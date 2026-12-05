// DS de 1re année (niveau concours, programme MPSI / PCSI), ajoutés le 2026-12-05.
// Même format que ds.js, avec un champ niveau affiché à la place de « X-ENS ».
{
const R=String.raw;
const D=window.DS=window.DS||[];

D.push({id:'newton',niveau:'1re année',titre:'Racines carrées de Héron et méthode de Newton',theme:'Suites et analyse',fil:'MPSI · PCSI',duree:2,
resume:'On étudie la suite de Héron qui calcule \\(\\sqrt a\\), puis la méthode de Newton en général : convergence quadratique et cas où elle échoue.',
intro:R`<p>On étudie des suites récurrentes \(x_{n+1}=N(x_n)\) qui approchent une racine d'une équation \(f(x)=0\), et la vitesse à laquelle elles le font.</p>`,
parties:[
{t:'Partie I. La suite de Héron',intro:R`<p>Soit \(a\gt0\), \(u_0\gt0\) et \(u_{n+1}=\frac12\big(u_n+\frac a{u_n}\big)\).</p>`,q:[
[R`Montrer que la suite est bien définie, que \(u_n\gt0\) pour tout \(n\), et que \(u_{n+1}-\sqrt a=\dfrac{(u_n-\sqrt a)^2}{2u_n}\).`,
R`Par récurrence, si \(u_n\gt0\), alors \(u_{n+1}\) est défini et strictement positif comme demi-somme de deux réels \(\gt0\). Ensuite \(u_{n+1}-\sqrt a=\frac{u_n^2+a-2\sqrt a\,u_n}{2u_n}=\frac{(u_n-\sqrt a)^2}{2u_n}\).`],
[R`En déduire que \(u_n\ge\sqrt a\) pour \(n\ge1\), que \((u_n)_{n\ge1}\) est décroissante, et qu'elle converge vers \(\sqrt a\).`,
R`La question 1 donne \(u_{n+1}-\sqrt a\ge0\) pour tout \(n\ge0\). Pour \(n\ge1\), \(u_{n+1}-u_n=\frac{a-u_n^2}{2u_n}\le0\). La suite \((u_n)_{n\ge1}\) décroît et est minorée par \(\sqrt a\) : elle converge vers \(\ell\ge\sqrt a\gt0\). Par continuité de \(x\mapsto\frac12(x+\frac ax)\) en \(\ell\), \(\ell=\frac12(\ell+\frac a\ell)\), donc \(\ell^2=a\) et \(\ell=\sqrt a\).`],
[R`On pose \(v_n=\dfrac{u_n-\sqrt a}{2\sqrt a}\). Montrer que \(0\le v_{n+1}\le v_n^2\) pour \(n\ge1\), puis que \(0\le u_n-\sqrt a\le2\sqrt a\,v_1^{\,2^{n-1}}\) pour \(n\ge1\).`,
R`Pour \(n\ge1\), \(u_n\ge\sqrt a\), donc \(u_{n+1}-\sqrt a=\frac{(u_n-\sqrt a)^2}{2u_n}\le\frac{(u_n-\sqrt a)^2}{2\sqrt a}\). En divisant par \(2\sqrt a\) : \(v_{n+1}\le\frac{(u_n-\sqrt a)^2}{4a}=v_n^2\). Par récurrence, \(v_n\le v_1^{2^{n-1}}\) : c'est vrai pour \(n=1\), et \(v_{n+1}\le v_n^2\le v_1^{2^n}\). On multiplie par \(2\sqrt a\).`],
[R`Application : \(a=2\), \(u_0=1\). Calculer \(u_1,u_2,u_3\) sous forme de fractions, et majorer l'erreur \(u_3-\sqrt2\) à l'aide de la question 3, sachant que \(1{,}414\lt\sqrt2\lt1{,}415\).`,
R`\(u_1=\frac32\), \(u_2=\frac12\big(\frac32+\frac43\big)=\frac{17}{12}\), \(u_3=\frac12\big(\frac{17}{12}+\frac{24}{17}\big)=\frac{289+288}{408}=\frac{577}{408}\). Ensuite \(v_1=\frac{1{,}5-\sqrt2}{2\sqrt2}\lt\frac{0{,}086}{2{,}828}\lt0{,}0305\), donc \(u_3-\sqrt2\le2\sqrt2\,v_1^4\lt2{,}83\times8{,}7\cdot10^{-7}\lt2{,}5\cdot10^{-6}\). (La vraie erreur vaut environ \(2{,}1\cdot10^{-6}\).) Le nombre de décimales exactes double à peu près à chaque étape : c'est la <b>convergence quadratique</b>.`]]},
{t:'Partie II. La méthode de Newton',intro:R`<p>Soit \(f\) de classe \(C^2\) sur un intervalle \(I\), et \(\alpha\in I\) avec \(f(\alpha)=0\). On suppose qu'il existe \(r\gt0\) tel que \(J_r=[\alpha-r,\alpha+r]\subset I\) et des constantes \(m,M\gt0\) telles que \(|f'|\ge m\) et \(|f''|\le M\) sur \(J_r\). On pose \(N(x)=x-\frac{f(x)}{f'(x)}\) pour \(x\in J_r\), et \(K=\frac M{2m}\).</p>`,q:[
[R`Interpréter géométriquement \(N(x)\), et vérifier que la suite de Héron est la méthode de Newton pour une fonction \(f\) que l'on précisera.`,
R`\(N(x)\) est l'abscisse du point où la tangente à la courbe de \(f\) en \(x\) coupe l'axe des abscisses : cette tangente a pour équation \(y=f(x)+f'(x)(t-x)\), qui s'annule en \(t=x-\frac{f(x)}{f'(x)}\). Pour \(f(x)=x^2-a\) : \(N(x)=x-\frac{x^2-a}{2x}=\frac12\big(x+\frac ax\big)\).`],
[R`À l'aide de l'inégalité de Taylor-Lagrange, montrer que \(|N(x)-\alpha|\le K|x-\alpha|^2\) pour tout \(x\in J_r\).`,
R`L'inégalité de Taylor-Lagrange à l'ordre 1 entre \(x\) et \(\alpha\) donne \(\big|f(\alpha)-f(x)-f'(x)(\alpha-x)\big|\le\frac M2|\alpha-x|^2\). Comme \(f(\alpha)=0\) : \(|f(x)+f'(x)(\alpha-x)|\le\frac M2|x-\alpha|^2\). Or \(N(x)-\alpha=\frac{f'(x)(x-\alpha)-f(x)}{f'(x)}=-\frac{f(x)+f'(x)(\alpha-x)}{f'(x)}\), donc \(|N(x)-\alpha|\le\frac M{2m}|x-\alpha|^2\).`],
[R`Soit \(\rho=\min\big(r,\frac1{2K}\big)\). Montrer que \(J_\rho\) est stable par \(N\), puis que pour \(x_0\in J_\rho\), la suite \(x_{n+1}=N(x_n)\) vérifie \(|x_n-\alpha|\le\frac1K\,2^{-2^n}\).`,
R`Si \(|x-\alpha|\le\rho\), alors \(|N(x)-\alpha|\le K\rho\cdot|x-\alpha|\le\frac12|x-\alpha|\le\rho\) : \(J_\rho\) est stable, et la suite est bien définie. Posons \(w_n=K|x_n-\alpha|\). La question 6 donne \(w_{n+1}\le w_n^2\), donc \(w_n\le w_0^{2^n}\le\big(\frac12\big)^{2^n}\), puisque \(w_0\le K\rho\le\frac12\).`],
[R`Exemple historique de Newton : \(f(x)=x^3-2x-5\), \(x_0=2\). Calculer \(x_1\) et une valeur approchée de \(x_2\) à \(10^{-6}\) près.`,
R`\(f(2)=-1\), \(f'(x)=3x^2-2\), \(f'(2)=10\) : \(x_1=2{,}1\). Puis \(f(2{,}1)=9{,}261-4{,}2-5=0{,}061\) et \(f'(2{,}1)=11{,}23\), donc \(x_2=2{,}1-\frac{0{,}061}{11{,}23}\approx2{,}094568\). La racine vaut \(2{,}0945515\ldots\) : trois décimales justes dès \(x_2\), et \(x_3\) en donne environ huit.`]]},
{t:'Partie III. Quand les hypothèses tombent',q:[
[R`Racine double. Pour \(f(x)=x^2\) et \(x_0\ne0\), calculer \(x_n\). La convergence est-elle quadratique ? Quelle hypothèse manque ?`,
R`\(N(x)=x-\frac{x^2}{2x}=\frac x2\), donc \(x_n=\frac{x_0}{2^n}\) : convergence géométrique seulement, on gagne un bit par itération. L'hypothèse \(f'(\alpha)\ne0\) n'est pas satisfaite (0 est racine double), donc aucun \(m\gt0\) ne convient près de 0.`],
[R`Racine cubique. Pour \(f(x)=\sqrt[3]x\) (définie sur \(\mathbb R\), impaire) et \(x_0\ne0\), montrer que la suite de Newton diverge.`,
R`Pour \(x\ne0\), \(f'(x)=\frac13|x|^{-2/3}\) et \(\frac{f(x)}{f'(x)}=3x\), donc \(N(x)=-2x\) et \(x_n=(-2)^nx_0\) : \(|x_n|\to+\infty\). Ici \(f'\) n'est pas bornée près de la racine, et \(f\) n'est même pas dérivable en 0.`],
[R`Un cycle. Pour \(f(x)=x^3-2x+2\) et \(x_0=0\), calculer \(x_1\) et \(x_2\). Conclure.`,
R`\(f(0)=2\), \(f'(0)=-2\), donc \(x_1=1\). \(f(1)=1\), \(f'(1)=1\), donc \(x_2=0\). La suite est 2-périodique, \(0,1,0,1,\dots\), et ne converge pas, bien que \(f\) ait une racine réelle (vers \(-1{,}77\)). La méthode de Newton n'a de garantie que <i>localement</i>, pour \(x_0\) assez proche de la racine.`]]}]});

D.push({id:'fibonacci',niveau:'1re année',titre:'Nombres de Fibonacci : matrices et arithmétique',theme:'Algèbre et arithmétique',fil:'MPSI',duree:3,
resume:'Une matrice 2 × 2 donne en quelques lignes Cassini, la formule d\'addition et le PGCD de deux nombres de Fibonacci ; on finit par Binet et Zeckendorf.',
intro:R`<p>La suite de Fibonacci est définie par \(F_0=0\), \(F_1=1\) et \(F_{n+2}=F_{n+1}+F_n\). On pose \(A=\begin{pmatrix}1&1\\1&0\end{pmatrix}\) et on note \(a\wedge b\) le PGCD de deux entiers.</p>`,
parties:[
{t:'Partie I. La matrice de Fibonacci',q:[
[R`Montrer que pour tout \(n\ge1\), \(A^n=\begin{pmatrix}F_{n+1}&F_n\\F_n&F_{n-1}\end{pmatrix}\).`,
R`Pour \(n=1\), \(F_2=1\), \(F_1=1\), \(F_0=0\) : c'est \(A\). Si c'est vrai au rang \(n\), \(A^{n+1}=A^nA=\begin{pmatrix}F_{n+1}+F_n&F_{n+1}\\F_n+F_{n-1}&F_n\end{pmatrix}=\begin{pmatrix}F_{n+2}&F_{n+1}\\F_{n+1}&F_n\end{pmatrix}\).`],
[R`En déduire l'identité de Cassini : \(F_{n+1}F_{n-1}-F_n^2=(-1)^n\) pour \(n\ge1\).`,
R`\(\det(A^n)=(\det A)^n=(-1)^n\), et \(\det(A^n)=F_{n+1}F_{n-1}-F_n^2\).`],
[R`En écrivant \(A^{m+n}=A^mA^n\), montrer que \(F_{m+n}=F_{m+1}F_n+F_mF_{n-1}\) pour \(m,n\ge1\).`,
R`On compare les coefficients en position \((1,2)\) : à gauche \(F_{m+n}\), à droite \(F_{m+1}F_n+F_mF_{n-1}\) (ligne 1 de \(A^m\) fois colonne 2 de \(A^n\)).`],
[R`Montrer que \(F_n\wedge F_{n+1}=1\) pour tout \(n\).`,
R`D'après Cassini, \(F_{n+2}F_n-F_{n+1}^2=\pm1\), donc un diviseur commun de \(F_n\) et \(F_{n+1}\) divise 1. On peut aussi raisonner par récurrence : \(F_{n+1}\wedge F_{n+2}=F_{n+1}\wedge(F_{n+2}-F_{n+1})=F_{n+1}\wedge F_n\).`]]},
{t:'Partie II. PGCD de deux nombres de Fibonacci',q:[
[R`Montrer que \(F_{m+n}\wedge F_n=F_m\wedge F_n\) pour \(m\ge0\) et \(n\ge1\).`,
R`Si \(m=0\), c'est clair. Sinon, par la question 3, \(F_{m+n}\equiv F_mF_{n-1}\pmod{F_n}\), donc \(F_{m+n}\wedge F_n=(F_mF_{n-1})\wedge F_n\). Comme \(F_{n-1}\wedge F_n=1\) (question 4), un diviseur commun de \(F_mF_{n-1}\) et \(F_n\) est premier avec \(F_{n-1}\), donc divise \(F_m\) par le lemme de Gauss. D'où \((F_mF_{n-1})\wedge F_n=F_m\wedge F_n\).`],
[R`En déduire que \(F_a\wedge F_b=F_{a\wedge b}\) pour tous \(a,b\ge0\), puis que \(m\mid n\Rightarrow F_m\mid F_n\).`,
R`La question 5 dit que \(F_a\wedge F_b=F_{a-b}\wedge F_b\) pour \(a\ge b\ge1\). On peut donc faire sur les indices exactement les soustractions de l'algorithme d'Euclide (version par soustractions), qui mène de \((a,b)\) à \((a\wedge b,0)\). À la fin, \(F_{a\wedge b}\wedge F_0=F_{a\wedge b}\wedge0=F_{a\wedge b}\). Si \(m\mid n\), alors \(F_m\wedge F_n=F_m\), donc \(F_m\mid F_n\). Par exemple \(F_{12}=144\) est divisible par \(F_3=2\), \(F_4=3\) et \(F_6=8\).`],
[R`Calculer \(F_n\bmod 2\) et \(F_n\bmod3\) pour les premières valeurs de \(n\), et montrer que \(F_n\) est pair si et seulement si \(3\mid n\).`,
R`Modulo 2 : \(0,1,1,0,1,1,\dots\), de période 3, car un couple de valeurs consécutives détermine toute la suite. Modulo 3 : \(0,1,1,2,0,2,2,1,0,1,\dots\), de période 8. Donc \(F_n\) est pair si et seulement si \(3\mid n\). On le retrouve avec la question 6 : \(F_3=2\) et \(F_n\wedge2=F_{n\wedge3}\wedge2\) vaut 2 si et seulement si \(3\mid n\).`]]},
{t:'Partie III. Formule de Binet',q:[
[R`Soit \(\varphi=\frac{1+\sqrt5}2\) et \(\psi=\frac{1-\sqrt5}2\). Montrer que \(F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}\).`,
R`\(\varphi\) et \(\psi\) sont les racines de \(r^2=r+1\), donc \(F_n=\lambda\varphi^n+\mu\psi^n\) (suite récurrente linéaire d'ordre 2 à racines distinctes). \(F_0=0\) donne \(\mu=-\lambda\), et \(F_1=\lambda(\varphi-\psi)=\lambda\sqrt5=1\).`],
[R`Montrer que \(F_n\) est l'entier le plus proche de \(\frac{\varphi^n}{\sqrt5}\), et que \(\frac{F_{n+1}}{F_n}\to\varphi\).`,
R`\(|\psi|\lt1\), donc \(\big|F_n-\frac{\varphi^n}{\sqrt5}\big|=\frac{|\psi|^n}{\sqrt5}\le\frac1{\sqrt5}\lt\frac12\). Ensuite \(\frac{F_{n+1}}{F_n}=\frac{\varphi^{n+1}-\psi^{n+1}}{\varphi^n-\psi^n}=\varphi\cdot\frac{1-(\psi/\varphi)^{n+1}}{1-(\psi/\varphi)^n}\to\varphi\) car \(|\psi/\varphi|\lt1\).`],
[R`Montrer que \(\sum_{k=1}^nF_k=F_{n+2}-1\) et \(\sum_{k=1}^nF_k^2=F_nF_{n+1}\).`,
R`\(F_k=F_{k+2}-F_{k+1}\), et la somme télescope en \(F_{n+2}-F_2=F_{n+2}-1\). Ensuite \(F_k^2=F_k(F_{k+1}-F_{k-1})=F_kF_{k+1}-F_{k-1}F_k\) pour \(k\ge1\), qui télescope en \(F_nF_{n+1}-F_0F_1=F_nF_{n+1}\). Géométriquement : des carrés de côtés \(F_1,\dots,F_n\) pavent un rectangle \(F_n\times F_{n+1}\).`]]},
{t:'Partie IV. Théorème de Zeckendorf',q:[
[R`Montrer que tout entier \(n\ge1\) est somme de nombres de Fibonacci \(F_k\) (\(k\ge2\)) d'indices distincts et deux à deux non consécutifs.`,
R`Récurrence forte. Les entiers \(1=F_2\), \(2=F_3\), \(3=F_4\) conviennent. Soit \(n\ge1\) et \(k\ge2\) maximal avec \(F_k\le n\), de sorte que \(n\lt F_{k+1}\). Si \(n=F_k\), c'est fini. Sinon \(r=n-F_k\) vérifie \(1\le r\lt F_{k+1}-F_k=F_{k-1}\). Par hypothèse, \(r\) s'écrit comme somme convenable, et tous ses termes sont \(\le r\lt F_{k-1}\), donc d'indices \(\le k-2\). En ajoutant \(F_k\), on obtient une écriture convenable de \(n\). Exemple : \(100=89+8+3=F_{11}+F_6+F_4\).`]]}]});

D.push({id:'marche-1a',niveau:'1re année',titre:'Chemins, réflexion et scrutin',theme:'Dénombrement et probabilités',fil:'MPSI · PCSI',duree:3,
resume:'Le principe de réflexion d\'André donne le théorème du scrutin, les nombres de Catalan et la probabilité de ne jamais revenir à 0.',
intro:R`<p>Un <b>chemin</b> de longueur \(n\) est une suite \((\varepsilon_1,\dots,\varepsilon_n)\in\{-1,1\}^n\) ; on note \(S_0=s\) le point de départ et \(S_k=s+\varepsilon_1+\dots+\varepsilon_k\). On le représente par la ligne brisée qui joint les points \((k,S_k)\). Pour \(n\ge1\) et \(j\in\mathbb Z\), on note \(N_n(j)\) le nombre de chemins de longueur \(n\) qui vont de la hauteur 0 à la hauteur \(j\).</p><p>Dans les questions de probabilités, les \(2^n\) chemins partant de 0 sont équiprobables (on lance \(n\) pièces équilibrées), et l'on pose \(u_{2n}=P(S_{2n}=0)\).</p>`,
parties:[
{t:'Partie I. Compter les chemins',q:[
[R`Montrer que \(N_n(j)=\binom n{(n+j)/2}\) si \(|j|\le n\) et \(n+j\) est pair, et 0 sinon. En déduire \(u_{2n}=\binom{2n}n4^{-n}\).`,
R`Si le chemin a \(p\) pas montants et \(q\) descendants, \(p+q=n\) et \(p-q=j\), donc \(p=\frac{n+j}2\), qui doit être un entier entre 0 et \(n\). Le chemin est déterminé par les positions des \(p\) pas montants : \(\binom np\) choix. Pour \(n\to2n\), \(j=0\) : \(N_{2n}(0)=\binom{2n}n\) parmi \(4^n\) chemins.`],
[R`Montrer que \(\frac{u_{2n+2}}{u_{2n}}=\frac{2n+1}{2n+2}\). En admettant la formule de Stirling \(n!\sim\sqrt{2\pi n}\,(n/e)^n\), montrer que \(u_{2n}\sim\frac1{\sqrt{\pi n}}\).`,
R`\(\frac{u_{2n+2}}{u_{2n}}=\frac{(2n+2)(2n+1)}{(n+1)^2\cdot4}=\frac{2n+1}{2n+2}\). Ensuite \(\binom{2n}n=\frac{(2n)!}{(n!)^2}\sim\frac{\sqrt{4\pi n}\,(2n/e)^{2n}}{2\pi n\,(n/e)^{2n}}=\frac{4^n}{\sqrt{\pi n}}\).`]]},
{t:'Partie II. Le principe de réflexion',q:[
[R`Soient \(a,b\gt0\) et \(n\ge1\). Montrer que le nombre de chemins de longueur \(n\) allant de la hauteur \(a\) à la hauteur \(b\) et qui touchent la hauteur 0 est égal au nombre de chemins de longueur \(n\) allant de \(-a\) à \(b\), c'est-à-dire \(N_n(a+b)\).`,
R`À un chemin de \(a\) à \(b\) qui touche 0, on associe le chemin obtenu en changeant le signe de tous les pas jusqu'au premier instant \(T\) où il touche 0 : la portion avant \(T\) est réfléchie par rapport à l'axe, et le nouveau chemin part de \(-a\). Réciproquement, un chemin de \(-a\) à \(b\gt0\) passe forcément par 0 ; en réfléchissant la portion avant son premier passage en 0, on retrouve un chemin de \(a\) à \(b\) qui touche 0. Les deux opérations sont réciproques l'une de l'autre : c'est une bijection. Un chemin de \(-a\) à \(b\) monte de \(a+b\), d'où \(N_n(a+b)\).`],
[R`<b>Théorème du scrutin.</b> Soit \(k\gt0\) avec \(n+k\) pair. Montrer que le nombre de chemins de 0 à \(k\) en \(n\) pas tels que \(S_i\gt0\) pour \(1\le i\le n\) vaut \(\frac kn N_n(k)\).`,
R`Un tel chemin commence par un pas montant ; il reste un chemin de longueur \(n-1\) de la hauteur 1 à la hauteur \(k\) qui ne touche pas 0. Il y en a \(N_{n-1}(k-1)-N_{n-1}(k+1)\) par la question 3. Avec \(p=\frac{n+k}2\) : \(\binom{n-1}{p-1}-\binom{n-1}p=\binom np\Big(\frac pn-\frac{n-p}n\Big)=\frac{2p-n}n\binom np=\frac kn\binom np\).`],
[R`Lors d'une élection, le candidat A obtient \(p\) voix et B en obtient \(q\lt p\). Les bulletins sont dépouillés dans un ordre aléatoire uniforme. Quelle est la probabilité que A soit strictement en tête pendant tout le dépouillement ?`,
R`On code une voix pour A par \(+1\) et pour B par \(-1\) : les ordres de dépouillement correspondent aux \(N_{p+q}(p-q)\) chemins de 0 à \(p-q\), équiprobables. Par la question 4, la probabilité vaut \(\frac{p-q}{p+q}\). Par exemple, avec 60 voix contre 40, A est toujours en tête avec probabilité \(\frac15\).`]]},
{t:'Partie III. Catalan et retours à l\'origine',q:[
[R`Un <b>chemin de Dyck</b> de longueur \(2n\) va de 0 à 0 en restant \(\ge0\). Montrer qu'il y en a \(C_n=\frac1{n+1}\binom{2n}n\).`,
R`On compte les chemins de 0 à 0 de longueur \(2n\) qui descendent sous 0, c'est-à-dire touchent \(-1\). En réfléchissant la portion qui suit le premier passage en \(-1\) par rapport à la droite \(y=-1\), on obtient une bijection avec les chemins de 0 à \(-2\), au nombre de \(N_{2n}(-2)=\binom{2n}{n-1}\). Donc \(C_n=\binom{2n}n-\binom{2n}{n-1}=\binom{2n}n\big(1-\frac n{n+1}\big)=\frac1{n+1}\binom{2n}n\). On trouve \(1,1,2,5,14,42,\dots\)`],
[R`Montrer que \(P(S_1\gt0,\dots,S_{2n}\gt0)=\frac12u_{2n}\), puis que \(P(S_1\ne0,\dots,S_{2n}\ne0)=u_{2n}\).`,
R`On décompose selon la valeur finale \(S_{2n}=2k\), \(1\le k\le n\). Comme à la question 4, le nombre de chemins strictement positifs de 0 à \(2k\) vaut \(N_{2n-1}(2k-1)-N_{2n-1}(2k+1)\). La somme sur \(k\) télescope : il reste \(N_{2n-1}(1)=\binom{2n-1}n=\frac12\binom{2n}n\). En divisant par \(4^n\), on obtient \(\frac12u_{2n}\). Par symétrie, les chemins strictement négatifs ont la même probabilité, d'où \(P(S_i\ne0\ \forall i\le2n)=u_{2n}\).`],
[R`Soit \(R_n\) le nombre de retours en 0 avant l'instant \(2n\) : \(R_n=\sum_{k=1}^n\mathbf 1_{\{S_{2k}=0\}}\). Calculer \(E(R_n)\) et, en admettant qu'on peut ici sommer les équivalents, montrer que \(E(R_n)\sim2\sqrt{\frac n\pi}\).`,
R`Par linéarité, \(E(R_n)=\sum_{k=1}^nu_{2k}\), avec \(u_{2k}\sim\frac1{\sqrt{\pi k}}\). Par comparaison série-intégrale, \(\sum_{k=1}^n\frac1{\sqrt k}\sim\int_1^n\frac{dt}{\sqrt t}\sim2\sqrt n\). Donc \(E(R_n)\sim\frac{2\sqrt n}{\sqrt\pi}\). En \(2n\) lancers, on ne revient à l'égalité qu'environ \(\sqrt n\) fois : beaucoup moins que l'intuition ne le suggère. C'est le début des lois de l'arcsinus.`]]}]});
}
