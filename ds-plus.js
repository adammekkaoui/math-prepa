// DS ajoutés le 2026-12-05 : un sujet de 1re année et un sujet de 2e année de difficulté intermédiaire.
// Même format que ds.js ; le champ niveau range le DS dans son groupe sur la page des DS.
{
const R=String.raw;
const D=window.DS=window.DS||[];

D.push({id:'irrationnels',niveau:'1re année',titre:'Irrationalité de e et de π',theme:'Suites, séries et intégration',fil:'MPSI · PCSI',duree:3,
resume:R`On démontre que \(e\) est irrationnel grâce à sa série, puis que \(\pi\) l'est aussi, par la méthode d'Ivan Niven : un polynôme bien choisi et une intégrale qui serait un entier strictement compris entre 0 et 1.`,
intro:R`<p>Un réel est rationnel s'il s'écrit \(\frac pq\) avec \(p\in\mathbb Z\) et \(q\in\mathbb N^*\). On démontre ici que \(e\) et \(\pi\) ne le sont pas. Les deux preuves suivent le même schéma : en supposant le nombre rationnel, on fabrique un entier strictement compris entre 0 et 1, ce qui est absurde.</p>`,
inspi:'la preuve classique pour e (attribuée à Fourier) et celle d\'Ivan Niven pour π (1947)',
parties:[
{t:'Partie I. Le nombre e est irrationnel',intro:R`<p>On pose \(S_n=\sum_{k=0}^n\frac1{k!}\) pour \(n\in\mathbb N\).</p>`,q:[
[R`À l'aide de la formule de Taylor avec reste intégral appliquée à \(\exp\) entre 0 et 1, montrer que \(e-S_n=\int_0^1\frac{(1-t)^n}{n!}e^t\,dt\). En déduire que \(0\lt e-S_n\le\frac e{(n+1)!}\), puis que \(S_n\to e\).`,
R`La formule de Taylor avec reste intégral à l'ordre \(n\) pour \(\exp\), de classe \(C^\infty\), donne \(e^1=\sum_{k=0}^n\frac1{k!}+\int_0^1\frac{(1-t)^n}{n!}e^t\,dt\). L'intégrande est continue, positive et non identiquement nulle, donc \(e-S_n\gt0\). En majorant \(e^t\le e\) : \(e-S_n\le\frac e{n!}\int_0^1(1-t)^ndt=\frac e{(n+1)!}\). Comme \(\frac e{(n+1)!}\to0\), \(S_n\to e\).`],
[R`Montrer plus précisément que \(0\lt e-S_n\lt\frac1{n!\,n}\) pour tout \(n\ge1\).`,
R`D'après la question 1, \(e-S_n=\lim_{m\to\infty}(S_m-S_n)=\sum_{k\ge n+1}\frac1{k!}\). Pour \(k\ge n+1\), \(\frac{n!}{k!}=\frac1{(n+1)(n+2)\cdots k}\le\frac1{(n+1)^{k-n}}\), avec inégalité stricte dès \(k\ge n+2\). Donc \(n!\,(e-S_n)\lt\sum_{j\ge1}\frac1{(n+1)^j}=\frac{1/(n+1)}{1-1/(n+1)}=\frac1n\).`],
[R`On suppose que \(e=\frac pq\) avec \(p,q\in\mathbb N^*\). Montrer que \(A=q!\,(e-S_q)\) est un entier, et conclure.`,
R`\(q!\,e=p\,(q-1)!\) est un entier, et \(q!\,S_q=\sum_{k=0}^q\frac{q!}{k!}\) aussi, car \(k!\) divise \(q!\) pour \(k\le q\). Donc \(A\in\mathbb Z\). Par la question 2, \(0\lt A\lt\frac1q\le1\) : c'est un entier strictement compris entre 0 et 1, ce qui est absurde. Donc \(e\notin\mathbb Q\).`],
[R`Montrer que pour \(n\ge2\), la partie fractionnaire de \(n!\,e\) est \(x_n=n!\,(e-S_n)\), puis que \(n\sin(2\pi\,n!\,e)\to2\pi\).`,
R`On a \(n!\,e=n!\,S_n+x_n\), avec \(n!\,S_n\in\mathbb Z\) et \(0\lt x_n\lt\frac1n\lt1\) : \(x_n\) est la partie fractionnaire de \(n!\,e\). De plus \(x_n=\sum_{k\ge n+1}\frac{n!}{k!}\ge\frac1{n+1}\), donc \(\frac n{n+1}\le nx_n\lt1\) et \(nx_n\to1\). Par périodicité, \(\sin(2\pi\,n!\,e)=\sin(2\pi x_n)\sim2\pi x_n\) puisque \(x_n\to0\), d'où \(n\sin(2\pi\,n!\,e)\sim2\pi\,nx_n\to2\pi\).`]]},
{t:'Partie II. Des polynômes à dérivées entières',intro:R`<p>Dans les parties II et III, on suppose que \(\pi=\frac ab\) avec \(a,b\in\mathbb N^*\). Pour \(n\in\mathbb N^*\), on pose \(f_n(x)=\frac{x^n(a-bx)^n}{n!}\) et \(F_n=\sum_{j=0}^n(-1)^jf_n^{(2j)}\).</p>`,q:[
[R`Montrer que \(f_n(\pi-x)=f_n(x)\) pour tout réel \(x\).`,
R`Comme \(a=b\pi\), on a \(a-b(\pi-x)=bx\) et \(\pi-x=\frac{a-bx}b\). Donc \(f_n(\pi-x)=\frac{(\pi-x)^n(bx)^n}{n!}=\frac1{n!}\Big(\frac{a-bx}b\Big)^nb^nx^n=\frac{(a-bx)^nx^n}{n!}=f_n(x)\).`],
[R`Montrer que \(f_n^{(k)}(0)\in\mathbb Z\) pour tout \(k\in\mathbb N\). On pourra écrire \(n!\,f_n(x)=\sum_{m=n}^{2n}c_mx^m\) avec des entiers \(c_m\).`,
R`En développant \((a-bx)^n\) par la formule du binôme, \(n!\,f_n(x)=x^n(a-bx)^n=\sum_{m=n}^{2n}c_mx^m\) avec \(c_m\in\mathbb Z\). Or \(f_n^{(k)}(0)\) vaut \(k!\) fois le coefficient de \(x^k\) dans \(f_n\). Si \(k\lt n\) ou \(k\gt2n\), ce coefficient est nul. Si \(n\le k\le2n\), \(f_n^{(k)}(0)=\frac{k!}{n!}c_k\), entier car \(n!\) divise \(k!\).`],
[R`En déduire que \(f_n^{(k)}(\pi)\in\mathbb Z\) pour tout \(k\), puis que \(F_n(0)\) et \(F_n(\pi)\) sont des entiers.`,
R`En dérivant \(k\) fois l'égalité \(f_n(\pi-x)=f_n(x)\), on obtient \((-1)^kf_n^{(k)}(\pi-x)=f_n^{(k)}(x)\). En \(x=\pi\) : \(f_n^{(k)}(\pi)=(-1)^kf_n^{(k)}(0)\in\mathbb Z\). Enfin \(F_n(0)\) et \(F_n(\pi)\) sont des sommes finies de tels entiers.`]]},
{t:'Partie III. Une intégrale entière et petite',q:[
[R`Montrer que \(F_n''+F_n=f_n\), puis que la dérivée de \(x\mapsto F_n'(x)\sin x-F_n(x)\cos x\) est \(x\mapsto f_n(x)\sin x\).`,
R`\(F_n''=\sum_{j=0}^n(-1)^jf_n^{(2j+2)}=\sum_{j=1}^{n+1}(-1)^{j-1}f_n^{(2j)}\). Comme \(f_n\) est de degré \(2n\), \(f_n^{(2n+2)}=0\), donc \(F_n''=-\sum_{j=1}^n(-1)^jf_n^{(2j)}=-(F_n-f_n)\), soit \(F_n''+F_n=f_n\). Ensuite \(\big(F_n'\sin-F_n\cos\big)'=F_n''\sin+F_n'\cos-F_n'\cos+F_n\sin=(F_n''+F_n)\sin=f_n\sin\).`],
[R`En déduire que \(I_n=\int_0^\pi f_n(x)\sin x\,dx\) est un entier.`,
R`Par la question précédente, \(I_n=\big[F_n'(x)\sin x-F_n(x)\cos x\big]_0^\pi=F_n(\pi)+F_n(0)\), qui est un entier par la question 7.`],
[R`Montrer que \(0\lt I_n\le\pi\frac{(\pi a)^n}{n!}\) et conclure.`,
R`Sur \([0,\pi]\), \(0\le x\le\pi\) et \(0\le a-bx\le a\) (car \(b\pi=a\)), donc \(0\le f_n(x)\le\frac{(\pi a)^n}{n!}\), et \(f_n(x)\sin x\gt0\) sur \(]0,\pi[\). L'intégrale d'une fonction continue, positive et non identiquement nulle est strictement positive : \(0\lt I_n\le\pi\frac{(\pi a)^n}{n!}\). Or \(\frac{(\pi a)^n}{n!}\to0\) par croissances comparées. Pour \(n\) assez grand, \(I_n\) est donc un entier strictement compris entre 0 et 1 : c'est absurde. Ainsi \(\pi\) est irrationnel.`]]}]});

D.push({id:'dirichlet-laplace',niveau:'2e année',titre:'L\'intégrale de Dirichlet par la transformée de Laplace',theme:'Intégrales à paramètre',fil:'MP · PSI · PC',duree:3,
resume:R`On calcule \(\int_0^{+\infty}\frac{\sin t}t\,dt=\frac\pi2\) en étudiant \(F(x)=\int_0^{+\infty}e^{-xt}\frac{\sin t}t\,dt\) : convergence, dérivation sous l'intégrale, puis passage délicat à la limite en 0.`,
intro:R`<p>Pour \(x\ge0\) et sous réserve de convergence, on note \(F(x)=\int_0^{+\infty}e^{-xt}\frac{\sin t}t\,dt\), où \(t\mapsto\frac{\sin t}t\) est prolongée par 1 en \(t=0\). Le but est de montrer que \(F(0)=\int_0^{+\infty}\frac{\sin t}t\,dt\) vaut \(\frac\pi2\). La difficulté est que cette intégrale converge sans que la fonction soit intégrable : le théorème de convergence dominée ne s'applique pas en \(x=0\).</p>`,
inspi:'la méthode classique de la transformée de Laplace et de la dérivation sous le signe intégrale',
parties:[
{t:'Partie I. Convergence',q:[
[R`Montrer que \(\int_0^{+\infty}\frac{\sin t}t\,dt\) converge, mais que \(t\mapsto\frac{\sin t}t\) n'est pas intégrable sur \([0,+\infty[\).`,
R`La fonction est continue sur \([0,+\infty[\). Pour \(X\gt1\), une intégration par parties donne \(\int_1^X\frac{\sin t}tdt=\Big[-\frac{\cos t}t\Big]_1^X-\int_1^X\frac{\cos t}{t^2}dt\). Le crochet a une limite quand \(X\to+\infty\), et \(\frac{\cos t}{t^2}\) est intégrable sur \([1,+\infty[\), car dominée par \(\frac1{t^2}\) : l'intégrale converge. En revanche \(|\sin t|\ge\sin^2t=\frac{1-\cos2t}2\), donc \(\int_1^X\frac{|\sin t|}tdt\ge\frac12\ln X-\frac12\int_1^X\frac{\cos2t}tdt\). La dernière intégrale converge (même argument) et \(\ln X\to+\infty\) : la fonction n'est pas intégrable.`],
[R`Montrer que pour \(x\gt0\), \(t\mapsto e^{-xt}\frac{\sin t}t\) est intégrable sur \([0,+\infty[\). Ainsi \(F\) est définie sur \(\mathbb R_+\).`,
R`Cette fonction est continue sur \([0,+\infty[\) et \(\big|e^{-xt}\frac{\sin t}t\big|\le e^{-xt}\), car \(|\sin t|\le t\). Comme \(t\mapsto e^{-xt}\) est intégrable sur \(\mathbb R_+\) pour \(x\gt0\), elle l'est aussi. Pour \(x=0\), l'intégrale converge par la question 1.`]]},
{t:'Partie II. Calcul de F sur ]0,+∞[',q:[
[R`Montrer que \(F\) est de classe \(C^1\) sur \(]0,+\infty[\) et que \(F'(x)=-\int_0^{+\infty}e^{-xt}\sin t\,dt\).`,
R`Posons \(h(x,t)=e^{-xt}\frac{\sin t}t\). Pour tout \(t\), \(x\mapsto h(x,t)\) est de classe \(C^1\), avec \(\frac{\partial h}{\partial x}(x,t)=-e^{-xt}\sin t\), continue par rapport à chaque variable. Pour \(a\gt0\) et \(x\ge a\) : \(\big|\frac{\partial h}{\partial x}(x,t)\big|\le e^{-at}\), intégrable sur \(\mathbb R_+\) et indépendante de \(x\). Le théorème de dérivation des intégrales à paramètre, appliqué sur chaque \([a,+\infty[\), donne \(F\in C^1(]0,+\infty[)\) et la formule annoncée.`],
[R`Calculer \(\int_0^{+\infty}e^{-xt}\sin t\,dt\) pour \(x\gt0\). En déduire qu'il existe une constante \(C\) telle que \(F(x)=C-\arctan x\) pour tout \(x\gt0\).`,
R`\(\int_0^{+\infty}e^{-xt}\sin t\,dt=\operatorname{Im}\int_0^{+\infty}e^{(i-x)t}dt=\operatorname{Im}\frac1{x-i}=\operatorname{Im}\frac{x+i}{x^2+1}=\frac1{1+x^2}\). Donc \(F'(x)=-\frac1{1+x^2}\) sur l'intervalle \(]0,+\infty[\), et \(F(x)=C-\arctan x\).`],
[R`Montrer que \(|F(x)|\le\frac1x\) pour \(x\gt0\). En déduire que \(C=\frac\pi2\).`,
R`\(|F(x)|\le\int_0^{+\infty}e^{-xt}dt=\frac1x\), qui tend vers 0 quand \(x\to+\infty\). Or \(C-\arctan x\to C-\frac\pi2\). Donc \(C=\frac\pi2\), et \(F(x)=\frac\pi2-\arctan x\) pour tout \(x\gt0\).`]]},
{t:'Partie III. Continuité en 0',q:[
[R`Soit \(A\gt0\). Montrer, par une intégration par parties, que pour tout \(x\ge0\) : \(\Big|\int_A^{+\infty}e^{-xt}\frac{\sin t}t\,dt\Big|\le\frac2A\).`,
R`Posons \(\varphi(t)=\frac{e^{-xt}}t\) : positive et décroissante sur \([A,+\infty[\), donc \(\varphi'\le0\). Pour \(B\gt A\) : \(\int_A^B\varphi(t)\sin t\,dt=\big[-\varphi(t)\cos t\big]_A^B+\int_A^B\varphi'(t)\cos t\,dt\). Le crochet est majoré en valeur absolue par \(\varphi(A)+\varphi(B)\le\frac1A+\frac1B\), et \(\Big|\int_A^B\varphi'(t)\cos t\,dt\Big|\le\int_A^B(-\varphi')=\varphi(A)-\varphi(B)\le\frac1A\). En faisant \(B\to+\infty\), on obtient la majoration \(\frac2A\), uniforme en \(x\ge0\).`],
[R`En déduire que \(F\) est continue en 0, puis que \(\int_0^{+\infty}\frac{\sin t}t\,dt=\frac\pi2\).`,
R`Soit \(\varepsilon\gt0\) et \(A=\frac6\varepsilon\). Pour \(x\ge0\), en coupant en \(A\) : \(|F(x)-F(0)|\le\int_0^A\big(1-e^{-xt}\big)\frac{|\sin t|}tdt+\frac2A+\frac2A\). Comme \(1-e^{-xt}\le xt\) et \(\frac{|\sin t|}t\le1\), le premier terme est majoré par \(\frac{xA^2}2\), qui est inférieur à \(\frac\varepsilon3\) pour \(x\) assez petit. Alors \(|F(x)-F(0)|\le\frac\varepsilon3+\frac{2\varepsilon}3=\varepsilon\) : \(F\) est continue en 0. Ainsi \(F(0)=\lim_{x\to0^+}\big(\frac\pi2-\arctan x\big)=\frac\pi2\).`]]},
{t:'Partie IV. Applications',q:[
[R`Calculer \(\int_0^{+\infty}\frac{\sin(\lambda t)}t\,dt\) pour \(\lambda\in\mathbb R\).`,
R`Pour \(\lambda\gt0\), le changement de variable \(u=\lambda t\) donne \(\frac\pi2\). L'intégrale est nulle pour \(\lambda=0\), et vaut \(-\frac\pi2\) pour \(\lambda\lt0\) par imparité. En résumé, elle vaut \(\frac\pi2\operatorname{sgn}(\lambda)\). Elle ne dépend pas de \(|\lambda|\) : dériver sous le signe intégrale par rapport à \(\lambda\) donnerait \(\int_0^{+\infty}\cos(\lambda t)\,dt\), qui diverge.`],
[R`Montrer que \(\int_0^{+\infty}\frac{\sin^2t}{t^2}\,dt=\frac\pi2\).`,
R`La fonction est intégrable (continue en 0, dominée par \(\frac1{t^2}\) en l'infini). Par parties sur \([\varepsilon,X]\) : \(\int_\varepsilon^X\frac{\sin^2t}{t^2}dt=\Big[-\frac{\sin^2t}t\Big]_\varepsilon^X+\int_\varepsilon^X\frac{2\sin t\cos t}tdt\). Le crochet tend vers 0 quand \(\varepsilon\to0\) et \(X\to+\infty\), et \(\int_0^{+\infty}\frac{\sin2t}tdt=\frac\pi2\) par la question 8. D'où la valeur \(\frac\pi2\).`],
[R`Pour \(x\gt0\), calculer \(G(x)=\int_0^{+\infty}e^{-xt}\frac{1-\cos t}t\,dt\) en adaptant la méthode de la partie II.`,
R`Comme en partie II, avec la domination \(e^{-xt}(1-\cos t)\le2e^{-at}\) pour \(x\ge a\gt0\), \(G\) est de classe \(C^1\) sur \(]0,+\infty[\) et \(G'(x)=-\int_0^{+\infty}e^{-xt}(1-\cos t)\,dt=-\frac1x+\frac x{1+x^2}\), car \(\int_0^{+\infty}e^{-xt}\cos t\,dt=\operatorname{Re}\frac1{x-i}=\frac x{1+x^2}\). Donc \(G(x)=\frac12\ln\big(1+\frac1{x^2}\big)+C\). Comme \(0\le\frac{1-\cos t}t\le\frac t2\), on a \(0\le G(x)\le\frac12\int_0^{+\infty}te^{-xt}dt=\frac1{2x^2}\to0\) en l'infini, d'où \(C=0\) et \(G(x)=\frac12\ln\big(1+\frac1{x^2}\big)\). Par exemple \(G(1)=\frac{\ln2}2\). Et \(G(x)\to+\infty\) quand \(x\to0\) : \(\int_0^{+\infty}\frac{1-\cos t}t\,dt\) diverge.`]]}]});
}
