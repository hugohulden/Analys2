const r = String.raw

const TAY = r`**Metod (F18): Maclaurin-/Taylorpolynom.** Derivera $n$ gånger, sätt in $x=0$ (Taylor: $x=a$) i varje derivata och sätt in i $P_n(x)=f(0)+f'(0)x+\frac{f''(0)}2x^2+\dots+\frac{f^{(n)}(0)}{n!}x^n$ (Taylor: $(x-a)^k$). **Felet (Sats 11.1, Lagrange):** $f(x)-P_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}x^{n+1}$ för något $\xi$ mellan 0 och $x$. Vi vet inte vilket $\xi$, så uppskatta med det **största** möjliga värdet av $|f^{(n+1)}|$.`
const STD = r`**Metod (F19): utvecklingar från formelbladet.** Derivera inte – utgå från $e^t$, $\sin t$, $\cos t$, $\ln(1+t)$, $(1+t)^k$, $\arctan t$. **Variabelbyte:** sätt t.ex. $t=x^2$. **Produkt:** 1. Utveckla varje faktor till rätt ordning. 2. Multiplicera ihop. 3. Behåll termer av grad $\le n$ och klumpa ihop resten i $B(x)x^{n+1}$ ($B$ begränsad nära 0).`
const GV = r`**Metod (F18–F19): gränsvärden med Maclaurinutveckling.** Ersätt funktionerna med utvecklingar. **Nämnarens grad** visar vilken ordning du behöver (får du $\lim B(x)$ har du tagit med för få termer). Bryt ut lägsta potensen, förkorta, och låt $B(x)x^k\to0$ eftersom $B$ är begränsad.`
const SER = r`**Metod (F19): Maclaurinserier.** Skriv om summan så att den liknar $e^x=\sum\frac{x^k}{k!}$, $\sin x=\sum(-1)^k\frac{x^{2k+1}}{(2k+1)!}$, $\cos x=\sum(-1)^k\frac{x^{2k}}{(2k)!}$ (eller $\ln(1+x)$, $\arctan x$), läs av vilket $x$ det är och sätt in.`

/** Lösningsförslag kapitel 11. */
export const SOL11: Record<string, string> = {
  '11.5a': r`${TAY}

Alla derivator av $e^x$ är 1 i $x=0$: $p_3(x)=1+x+\frac{x^2}{2}+\frac{x^3}{6}$.`,
  '11.5b': r`${TAY}

$R_4(x)=\frac{f^{(4)}(\theta x)}{4!}x^4=\frac{e^{\theta x}}{24}x^4$, $0\le\theta\le1$.`,
  '11.5c': r`${TAY}

För $|x|\le0{,}1$ är $e^{\theta x}\le e^{0{,}1}<3$, så $|R_4|\le\frac{3}{24}(0{,}1)^4=\frac18\cdot10^{-4}$.`,
  '11.5d': r`${TAY}

Samma uppskattning utan att sätta in $x$: $|R_4(x)|\le\frac{3}{24}x^4=\frac18x^4$.`,
  '11.18a': r`${STD}

$e^t=1+t+\frac{t^2}2+\frac{t^3}6+\frac{t^4}{24}$ med $t=\sin x=x-\frac{x^3}6+\dots$: $t^2=x^2-\frac{x^4}3$, $t^3=x^3$, $t^4=x^4$ (upp till $x^4$). Summan: $1+x+\frac{x^2}2+\left(-\frac16+\frac16\right)x^3+\left(-\frac16+\frac1{24}\right)x^4=1+x+\frac12x^2-\frac18x^4$.`,
  '11.18b': r`${STD}

$e^{\cos x}=e\cdot e^{u}$ med $u=\cos x-1=-\frac{x^2}2+\frac{x^4}{24}$. $e^u=1+u+\frac{u^2}2=1-\frac{x^2}2+\frac{x^4}{24}+\frac{x^4}8=1-\frac{x^2}2+\frac{x^4}6$. Multiplicera med $e$.`,
  '11.1a': r`${TAY}

**Derivera och sätt in $x=0$:**
| Derivata | I $x=0$ |
|---|---|
| $f=\ln(1+x)$ | $f(0)=\ln1=0$ |
| $f'=\frac1{1+x}$ | $f'(0)=1$ |
| $f''=-\frac1{(1+x)^2}$ | $f''(0)=-1$ |
| $f'''=\frac2{(1+x)^3}$ | $f'''(0)=2$ |
| $f^{(4)}=-\frac6{(1+x)^4}$ | $f^{(4)}(0)=-6$ |

**Sätt in i formeln:** $p_4(x)=0+1\cdot x+\frac{-1}2x^2+\frac2{3!}x^3+\frac{-6}{4!}x^4=x-\frac12x^2+\frac13x^3-\frac14x^4$.

De lägre ordningarna är början av samma polynom: $p_1=x$, $p_2=x-\frac12x^2$, $p_3=x-\frac12x^2+\frac13x^3$. (Jämför med $\ln(1+x)$ på formelbladet.)`,
  '11.1b': r`${TAY}

Med miniräknare: $f(0{,}1)=\ln1{,}1\approx0{,}095310$.
- $p_1(0{,}1)=0{,}1$
- $p_2(0{,}1)=0{,}1-0{,}005=0{,}0950$
- $p_3(0{,}1)=0{,}0950+0{,}000333\approx0{,}09533$
- $p_4(0{,}1)\approx0{,}09533-0{,}000025=0{,}095308$

**Kommentar:** varje ny ordning ger ungefär en korrekt decimal till. Nära $x=0$ blir approximationen bättre ju större $n$ (precis som $e^x$ på F18).`,
  '11.1c': r`${TAY}

| $x$ | $f(x)$ | $p_2(x)$ |
|---|---|---|
| $0{,}1$ | $0{,}0953$ | $0{,}0950$ |
| $0{,}01$ | $0{,}0099503$ | $0{,}0099500$ |
| $0{,}001$ | $0{,}0009995003$ | $0{,}0009995000$ |

**Kommentar:** felet $f(x)-p_2(x)$ är ungefär nästa term $\frac{x^3}3$. När $x$ blir 10 gånger mindre blir felet ungefär $10^3=1000$ gånger mindre. Det är vad $f(x)=p_2(x)+B(x)x^3$ säger: felet är "av storleksordning $x^3$".`,
  '11.2a': r`${TAY}

$f=e^x$: alla derivator är $e^x$, så $f(0)=f'(0)=f''(0)=f'''(0)=e^0=1$.
$$p_3(x)=1+x+\frac12x^2+\frac1{3!}x^3=1+x+\frac12x^2+\frac16x^3.$$`,
  '11.2b': r`${TAY}

Derivatorna $\sin x,\ \cos x,\ -\sin x,\ -\cos x$ ger i $x=0$: $0,\ 1,\ 0,\ -1$.
$$p_3(x)=0+1\cdot x+\frac02x^2+\frac{-1}{3!}x^3=x-\frac16x^3.$$`,
  '11.2c': r`${TAY}

Fortsätt från b): $f^{(4)}=\sin x$, $f^{(4)}(0)=0$. Termen $\frac0{4!}x^4$ försvinner, så
$$p_4(x)=p_3(x)=x-\frac16x^3.$$
($\sin x$ har bara udda potenser, jämför formelbladet.)`,
  '11.2d': r`${TAY}

$f=(1+x)^{1/2}$: $f'=\frac12(1+x)^{-1/2}$, $f''=-\frac14(1+x)^{-3/2}$. I $x=0$: $f(0)=1$, $f'(0)=\frac12$, $f''(0)=-\frac14$.
$$p_2(x)=1+\frac12x+\frac{-1/4}2x^2=1+\frac12x-\frac18x^2.$$
(Samma som formelbladets $(1+x)^k=1+kx+\frac{k(k-1)}{2!}x^2+\dots$ med $k=\frac12$.)`,
  '11.3a': r`${TAY}

$f(0)=1$ och $f'=\frac1{2\sqrt{1+x}}$ ger $f'(0)=\frac12$. $p_1(x)=f(0)+f'(0)x=1+\frac12x$, exakt högerledet i approximationen. Det är **tangentlinjen** i $x=0$.`,
  '11.3b': r`${TAY}

$y=p_1(x)$ är tangenten till $y=\sqrt{1+x}$ i $x=0$. Kurvorna sammanfaller nästan nära $x=0$ och glider isär längre bort (kurvan ligger under tangenten eftersom $f''<0$).`,
  '11.3c': r`${TAY}

**Sats 11.1 med $n=1$:** $f(x)=p_1(x)+\frac{f''(\xi)}{2!}x^2$ för något $\xi$ mellan 0 och $x$. Skriv $\xi=\theta x$, $0\le\theta\le1$.

$f''(t)=-\frac14(1+t)^{-3/2}$, så
$$R_2(x)=\frac{-\frac14(1+\theta x)^{-3/2}}2x^2=-\frac1{8(1+\theta x)^{3/2}}x^2.$$`,
  '11.3d': r`${TAY}

Om $x\ge0$ är $\theta x\ge0$, alltså $1+\theta x\ge1$ och $(1+\theta x)^{3/2}\ge1$. Då är
$$|R_2(x)|=\frac{x^2}{8(1+\theta x)^{3/2}}\le\frac{x^2}8.$$
(Vi vet inte *vilket* $\theta$ det är, så vi uppskattar med det **största** möjliga värdet.)`,
  '11.3e': r`${TAY}

För $0\le x\le0{,}1$: $|R_2(x)|\le\frac{x^2}8\le\frac{(0{,}1)^2}8=0{,}00125\le5\cdot10^{-3}$.

**Jämförelse:** $f(0{,}08)=\sqrt{1{,}08}\approx1{,}0392$ och $p_1(0{,}08)=1{,}04$. Felet $\approx0{,}0008$, inom gränsen.`,
  '11.3f': r`${TAY}

Vi vill ha $|R_2(x)|\le5\cdot10^{-4}$. Det räcker att $\frac{x^2}8\le5\cdot10^{-4}\iff x^2\le4\cdot10^{-3}\iff x\le\sqrt{40}\cdot10^{-2}\approx0{,}063$.

**Svar:** t.ex. $a=\sqrt{40}\cdot10^{-2}\approx0{,}06$.`,
  '11.3g': r`${TAY}

Från a) och c): $f(0)=1$, $f'(0)=\frac12$, $f''(0)=-\frac14$.
$$p_2(x)=1+\frac12x+\frac{-1/4}2x^2=1+\frac12x-\frac18x^2.$$`,
  '11.3h': r`${TAY}

$p_2$ har samma värde, lutning **och** krökning som $f$ i $x=0$, så kurvorna följer varandra längre än med $p_1$. Bättre approximation nära 0.`,
  '11.3i': r`${TAY}

**Sats 11.1 med $n=2$:** $R_3(x)=\frac{f'''(\theta x)}{3!}x^3$, $0\le\theta\le1$. $f'''(t)=\frac38(1+t)^{-5/2}$, så
$$R_3(x)=\frac{3}{8\cdot6}(1+\theta x)^{-5/2}x^3=\frac1{16(1+\theta x)^{5/2}}x^3.$$`,
  '11.3j': r`${TAY}

Som i d): $x\ge0\Rightarrow(1+\theta x)^{5/2}\ge1$, så $|R_3(x)|\le\frac{x^3}{16}$.`,
  '11.3k': r`${TAY}

För $0\le x\le0{,}1$: $|R_3(x)|\le\frac{(0{,}1)^3}{16}=6{,}25\cdot10^{-5}$, tio gånger bättre än med $p_1$.

**Jämförelse:** $f(0{,}08)\approx1{,}03923$ och $p_2(0{,}08)=1+0{,}04-0{,}0008=1{,}0392$.`,
  '11.4a': r`${TAY}

$\sin x$: derivatorna $\sin,\cos,-\sin$ ger i 0 värdena $0,1,0$. $p_1(x)=0+1\cdot x=x$ ✓. $p_2(x)=x+\frac02x^2=x$, alltså också $x$.`,
  '11.4b': r`${TAY}

**Sats 11.1** ($\xi=\theta x$, $0\le\theta\le1$, inte samma $\theta$ i båda):
- $n=1$: $R_2(x)=\frac{f''(\theta x)}{2!}x^2=-\frac12\sin(\theta x)\,x^2$.
- $n=2$: $R_3(x)=\frac{f'''(\theta x)}{3!}x^3=-\frac16\cos(\theta x)\,x^3$.`,
  '11.4c': r`${TAY}

Uppskatta med största möjliga värde ($|\sin|\le1$, $|\cos|\le1$):
- $|R_2(x)|\le\frac12x^2<\frac12(0{,}1)^2=0{,}005$.
- $|R_3(x)|\le\frac16|x|^3<\frac16(0{,}1)^3\approx0{,}00017$.

$R_3$-uppskattningen är minst, så den är bäst. Eftersom $p_1=p_2$ får vi den bättre uppskattningen "gratis".`,
  '11.6': r`${TAY}

**1. Maclaurinpolynomet av ordning 4 till $e^x$:** alla derivator är $e^x$, värdet 1 i 0:
$$p_4(x)=1+x+\frac{x^2}2+\frac{x^3}6+\frac{x^4}{24}.$$
Vänsterledet är alltså $|e^x-p_4(x)|$, storleken på felet.

**2. Lagranges restterm (Sats 11.1, $n=4$):** $e^x-p_4(x)=\frac{f^{(5)}(\xi)}{5!}x^5=\frac{e^\xi}{120}x^5$, $\xi$ mellan 0 och $x$.

**3. Uppskatta det största värdet:** $|x|\le1\Rightarrow\xi\le1\Rightarrow e^\xi\le e<3$. Alltså
$$|e^x-p_4(x)|=\frac{e^\xi}{120}|x|^5\le\frac3{120}|x|^5=\frac{|x|^5}{40}.\ \square$$`,
  '11.7': r`${TAY}

**1. $p_2$ för $\ln(1+x)$** (se 11.1): $p_2(x)=x-\frac{x^2}2$. Vänsterledet är $|\ln(1+x)-p_2(x)|=|R_3(x)|$.

**2. Lagrange ($n=2$):** $f'''(t)=\frac2{(1+t)^3}$, så $R_3(x)=\frac{f'''(\xi)}{3!}x^3=\frac{2}{6(1+\xi)^3}x^3$, $\xi$ mellan 0 och $x$.

**3. Uppskatta:** $|x|\le\frac12\Rightarrow\xi\ge-\frac12\Rightarrow1+\xi\ge\frac12\Rightarrow(1+\xi)^3\ge\frac18$. Alltså $\frac2{(1+\xi)^3}\le16$ och
$$|R_3(x)|\le\frac{16}6|x|^3=\frac{8|x|^3}3.\ \square$$`,
  '11.10': r`${TAY}

**1. Maclaurinutveckla $f(x)=e^x+e^{-x}$:**
| Derivata | I $x=0$ |
|---|---|
| $f=e^x+e^{-x}$ | $f(0)=2$ |
| $f'=e^x-e^{-x}$ | $f'(0)=0$ |
| $f''=e^x+e^{-x}$ | $f''(0)=2$ |
| $f'''=e^x-e^{-x}$ | $f'''(0)=0$ |
| $f^{(4)}=e^x+e^{-x}$ | |

$p_3(x)=2+0\cdot x+\frac22x^2+0=2+x^2$. Vänsterledet är $|f(x)-p_3(x)|=|R_4(x)|$.

**2. Lagrange:** $R_4(x)=\frac{f^{(4)}(\xi)}{4!}x^4=\frac{e^\xi+e^{-\xi}}{24}x^4$.

**3. Uppskatta:** $|\xi|\le1\Rightarrow e^\xi+e^{-\xi}\le e+e^{-1}\approx3{,}09<4$, så $|R_4(x)|\le\frac4{24}x^4=\frac16x^4$. $\square$`,
  '11.14a': r`${STD}

**Variabelbyte:** $e^t=1+t+\frac{t^2}2+\frac{t^3}{3!}+B(t)t^4$, sätt $t=2x$:
$$e^{2x}=1+2x+\frac{4x^2}2+\frac{8x^3}6+B(2x)\cdot16x^4=1+2x+2x^2+\frac43x^3+x^4B(x).$$
($16B(2x)$ är också begränsad nära 0, så vi kallar den $B(x)$ igen.)`,
  '11.14b': r`${STD}

$t=-x$ i $e^t$: $e^{-x}=1-x+\frac{x^2}2-\frac{x^3}6+x^4B(x)$.`,
  '11.14c': r`${STD}

$\cos t=1-\frac{t^2}2+B(t)t^4$ (ingen $t^3$-term!), sätt $t=\frac x2$:
$$\cos\frac x2=1-\frac{x^2}8+x^4B(x).$$`,
  '11.14d': r`${STD}

$\ln(1+t)=t-\frac{t^2}2+\dots$, sätt $t=x^2$: $\ln(1+x^2)=x^2-\frac{x^4}2+\dots$

Ordning 3 betyder termer upp till $x^3$. $x^2$ är den enda; $-\frac{x^4}2$ och resten klumpas ihop i resttermen:
$$\ln(1+x^2)=x^2+x^4B(x).$$`,
  '11.14e': r`${STD}

$t=-x^2$ i $\ln(1+t)$: $\ln(1-x^2)=-x^2-\frac{x^4}2-\dots=-x^2+x^4B(x)$.`,
  '11.15a': r`${STD}

**Formelbladet:** $(1+x)^k=1+kx+\frac{k(k-1)}{2!}x^2+B(x)x^3$. Med $k=\frac12$:
$$\sqrt{1+x}=1+\frac12x+\frac{\frac12\cdot(-\frac12)}2x^2+x^3B(x)=1+\frac12x-\frac18x^2+x^3B(x).$$
(Samma som på F19.)`,
  '11.15b': r`${STD}

$\frac1{1+x}=(1+x)^{-1}$, $k=-1$: $\frac{k(k-1)}2=\frac{(-1)(-2)}2=1$.
$$\frac1{1+x}=1-x+x^2+x^3B(x).$$`,
  '11.15c': r`${STD}

$k=\frac13$: $\frac{k(k-1)}2=\frac{\frac13\cdot(-\frac23)}2=-\frac19$.
$$(1+x)^{1/3}=1+\frac13x-\frac19x^2+x^3B(x).$$`,
  '11.15d': r`${STD}

$k=\frac12$ och variabelbyte $t=-\frac x2$:
$$\sqrt{1+t}=1+\frac12t-\frac18t^2+B(t)t^3=1-\frac x4-\frac18\cdot\frac{x^2}4+x^3B(x)=1-\frac14x-\frac1{32}x^2+x^3B(x).$$`,
  '11.15e': r`${STD}

$(1+t)^{1/3}=1+\frac13t+B(t)t^2$ med $t=x^2$: $1+\frac13x^2+B(x^2)x^4$. Ingen $x^3$-term finns, så resttermen kan skrivas $x^4B(x)$:
$$(1+x^2)^{1/3}=1+\frac13x^2+x^4B(x).$$`,
  '11.16a': r`${STD}

**1.** $e^x=1+x+\frac{x^2}2+\frac{x^3}6+\frac{x^4}{24}+B(x)x^5$.

**2. Multiplicera** med $(1-x^2)$:
$$\left(1+x+\frac{x^2}2+\frac{x^3}6+\frac{x^4}{24}\right)-\left(x^2+x^3+\frac{x^4}2\right)+(\text{grad}\ge5).$$
**3. Samla** grad $\le4$:
$$1+x+\left(\frac12-1\right)x^2+\left(\frac16-1\right)x^3+\left(\frac1{24}-\frac12\right)x^4=1+x-\frac12x^2-\frac56x^3-\frac{11}{24}x^4+x^5B(x).$$`,
  '11.16b': r`${STD}

$\sin x=x-\frac{x^3}6+B(x)x^5$. Multiplicera med $x$:
$$x\sin x=x^2-\frac{x^4}6+x^6B(x).$$`,
  '11.16c': r`${STD}

$\cos x-1=-\frac{x^2}2+\frac{x^4}{24}+\dots$, gånger $x$: $-\frac{x^3}2+\frac{x^5}{24}+\dots$ Ordning 4 ⇒ bara $x^3$-termen blir kvar:
$$x(\cos x-1)=-\frac12x^3+x^5B(x).$$`,
  '11.17a': r`${STD}

**1. Utveckla varje faktor till ordning 4** (bokens tips = F19:s produktrecept):
- $e^t=1+t+\frac{t^2}2+B(t)t^3$ med $t=x^2$: $e^{x^2}=1+x^2+\frac{x^4}2+B_1(x)x^6$.
- $\cos x=1-\frac{x^2}2+\frac{x^4}{24}+B_2(x)x^6$.

**2. Multiplicera ihop** (utan att tänka för mycket på resttermerna):
$$1\cdot\left(1-\frac{x^2}2+\frac{x^4}{24}\right)+x^2\left(1-\frac{x^2}2\right)+\frac{x^4}2\cdot1+(\text{grad}\ge6).$$
**3. Behåll grad $\le4$:** $1+\left(-\frac12+1\right)x^2+\left(\frac1{24}-\frac12+\frac12\right)x^4$.

**Svar:** $e^{x^2}\cos x=1+\frac12x^2+\frac1{24}x^4+x^6B(x)$.`,
  '11.17b': r`${STD}

**1.** $\sin x=x-\frac{x^3}6+B_1x^5$ och $\arctan x=x-\frac{x^3}3+B_2x^5$ (formelbladet).

**2. Multiplicera:** $x\cdot x+x\cdot\left(-\frac{x^3}3\right)+\left(-\frac{x^3}6\right)x+(\text{grad}\ge6)$.

**3.** $x^2-\left(\frac13+\frac16\right)x^4=x^2-\frac12x^4$.

**Svar:** $\sin x\arctan x=x^2-\frac12x^4+x^6B(x)$.`,
  '11.17c': r`${STD}

**1.** $1+\cos x=2-\frac{x^2}2+\frac{x^4}{24}+Bx^6=2\left(1+t\right)$ med $t=-\frac{x^2}4+\frac{x^4}{48}+Bx^6$.

**2. Logaritmlag:** $\ln(1+\cos x)=\ln2+\ln(1+t)$.

**3. Variabelbyte** i $\ln(1+t)=t-\frac{t^2}2+B(t)t^3$. $t^2=\frac{x^4}{16}+(\text{grad}\ge6)$ och $t^3$ har grad $\ge6$:
$$\ln(1+t)=-\frac{x^2}4+\frac{x^4}{48}-\frac{x^4}{32}+x^6B(x)=-\frac{x^2}4-\frac{x^4}{96}+x^6B(x).$$
**Svar:** $\ln(1+\cos x)=\ln2-\frac14x^2-\frac1{96}x^4+x^5B(x)$.`,
  '11.19': r`${TAY}

$f(0)=-1$; $f'=3x^2-10x+1\Rightarrow f'(0)=1$; $f''=6x-10\Rightarrow f''(0)=-10$; $f'''=6$.
$$p_3(x)=-1+x+\frac{-10}2x^2+\frac6{3!}x^3=x^3-5x^2+x-1=f(x).$$
**Varför?** $f^{(4)}\equiv0$, så Lagranges restterm $R_4=\frac{f^{(4)}(\xi)}{4!}x^4=0$. Ett polynom av grad $\le n$ är sitt eget Maclaurinpolynom av ordning $n$ (entydighet).`,
  '11.20': r`${GV}

Typen $\frac00$. Utveckla till ordning 2 (lägsta potensen som inte tar ut sig):
- $1-\cos x=1-\left(1-\frac{x^2}2+B_1x^4\right)=\frac{x^2}2+B_1x^4$.
- $\ln(1+x)-x=\left(x-\frac{x^2}2+B_2x^3\right)-x=-\frac{x^2}2+B_2x^3$.

**Bryt ut $x^2$ och förkorta:**
$$\frac{\frac{x^2}2+B_1x^4}{-\frac{x^2}2+B_2x^3}=\frac{\frac12+B_1x^2}{-\frac12+B_2x}\to\frac{1/2}{-1/2}=-1.$$`,
  '11.21a': r`${GV}

Nämnaren har grad 2 ⇒ ordning 2: $e^x=1+x+\frac{x^2}2+B(x)x^3$.
$$\frac{e^x-1-x}{x^2}=\frac{\frac{x^2}2+B(x)x^3}{x^2}=\frac12+B(x)x\to\frac12.$$`,
  '11.21b': r`${GV}

Täljaren har grad 3 ⇒ utveckla nämnaren till ordning 3. $\sin t=t-\frac{t^3}6+B(t)t^5$ med $t=2x$:
$$\sin2x-2x=-\frac{8x^3}6+x^5B(x)=-\frac43x^3+x^5B(x).$$
$$\frac{x^3}{-\frac43x^3+x^5B(x)}=\frac1{-\frac43+x^2B(x)}\to-\frac34.$$`,
  '11.22a': r`${GV}

Nämnaren: $x\sin x=x^2+x^4B$, grad 2 ⇒ täljaren till ordning 2:
- $\cos x=1-\frac{x^2}2+B_1x^4$
- $e^{x^2}=1+x^2+B_2x^4$ (variabelbyte $t=x^2$)

Täljaren: $-\frac{x^2}2-x^2+Bx^4=-\frac32x^2+Bx^4$.
$$\frac{-\frac32x^2+Bx^4}{x^2+Bx^4}=\frac{-\frac32+Bx^2}{1+Bx^2}\to-\frac32.$$`,
  '11.22b': r`${GV}

**Täljaren:** $\ln(1+t)=t-\frac{t^2}2+B(t)t^3$ med $t=-x$: $\ln(1-x)=-x-\frac{x^2}2+Bx^3$, så $x+\ln(1-x)=-\frac{x^2}2+Bx^3$.

**Nämnaren:** $(1+t)^{1/2}=1+\frac t2+B(t)t^2$ med $t=-x^2$: $\sqrt{1-x^2}=1-\frac{x^2}2+Bx^4$, så $1-\sqrt{1-x^2}=\frac{x^2}2+Bx^4$.
$$\frac{-\frac12+Bx}{\frac12+Bx^2}\to-1.$$`,
  '11.22c': r`${GV}

**Nämnaren:** $\cos t=1-\frac{t^2}2+Bt^4$ med $t=2x$: $\cos2x-1=-2x^2+Bx^4$, så $x(\cos2x-1)=-2x^3+Bx^5$. Grad 3 ⇒ täljaren till ordning 3.

**Täljaren:** $\sin x=x-\frac{x^3}6+B_1x^5$, $\arctan x=x-\frac{x^3}3+B_2x^5$:
$$\sin x-\arctan x=\left(-\frac16+\frac13\right)x^3+Bx^5=\frac{x^3}6+Bx^5.$$
$$\frac{\frac16+Bx^2}{-2+Bx^2}\to-\frac1{12}.$$`,
  '11.30': r`${SER}

$e^x=\sum_{k=0}^\infty\frac{x^k}{k!}$ för alla $x$. Med $x=1$: $\sum_{k=0}^\infty\frac{1^k}{k!}=\frac1{0!}+\frac1{1!}+\frac1{2!}+\dots=e^1=e$ (som på F19).`,
  '11.31a': r`${SER}

$\sum\frac{2^n}{n!}=\sum\frac{x^n}{n!}$ med $x=2$, alltså $e^2$.`,
  '11.31b': r`${SER}

Skriv ut termerna: $1-\frac13+\frac15-\frac17+\dots$ Jämför med $\arctan x=x-\frac{x^3}3+\frac{x^5}5-\dots=\sum_{k=1}^\infty(-1)^{k-1}\frac{x^{2k-1}}{2k-1}$ (formelbladet). Med $x=1$ (serien gäller även där) blir summan $\arctan1=\frac\pi4$.`,
  '11.31c': r`${SER}

$\sum(-1)^k\frac{\pi^{2k}}{(2k)!}=\sum(-1)^k\frac{x^{2k}}{(2k)!}$ med $x=\pi$, alltså cosinusserien: $\cos\pi=-1$.`,
  '11.31d': r`${SER}

Skriv om (som F19): $\frac{\pi^{2k+1}}{6^{2k+1}}=\left(\frac\pi6\right)^{2k+1}$, så summan är $\sum(-1)^k\frac{(\pi/6)^{2k+1}}{(2k+1)!}$, sinusserien med $x=\frac\pi6$: $\sin\frac\pi6=\frac12$.`,
  '11.31e': r`${SER}

$1-\frac12+\frac13-\frac14+\dots$ Jämför med $\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\dots=\sum_{k=1}^\infty(-1)^{k-1}\frac{x^k}k$. Med $x=1$: $\ln2$.`,
  '11.33a': r`${TAY}

**Derivator i $a=1$:**
- $f=\sqrt{1+x^2}$: $f(1)=\sqrt2$.
- $f'=\frac x{\sqrt{1+x^2}}$: $f'(1)=\frac1{\sqrt2}$.
- $f''=\frac1{(1+x^2)^{3/2}}$: $f''(1)=\frac1{2^{3/2}}=\frac1{2\sqrt2}$.

$$P_2(x)=\sqrt2+\frac1{\sqrt2}(x-1)+\frac{1}{2\cdot2\sqrt2}(x-1)^2=\sqrt2+\frac1{\sqrt2}(x-1)+\frac1{4\sqrt2}(x-1)^2.$$`,
  '11.33b': r`${TAY}

Alla derivator av $e^x$ är $e^x$, värdet $e$ i $x=1$:
$$P_3(x)=e+e(x-1)+\frac e2(x-1)^2+\frac e6(x-1)^3.$$`,
  '11.33c': r`${TAY}

**Derivator i $a=2$:**
- $f=\sqrt x$: $f(2)=\sqrt2$.
- $f'=\frac1{2\sqrt x}$: $f'(2)=\frac1{2\sqrt2}=\frac{\sqrt2}4$.
- $f''=-\frac1{4x^{3/2}}$: $f''(2)=-\frac1{4\cdot2\sqrt2}=-\frac{\sqrt2}{16}$.

$$P_2(x)=\sqrt2+\frac{\sqrt2}4(x-2)-\frac{\sqrt2}{32}(x-2)^2.$$`,
  '11.33d': r`${TAY}

$a=0$, alltså Maclaurin. $f=\tan x$: $f(0)=0$. $f'=1+\tan^2x$: $f'(0)=1$. $f''=2\tan x(1+\tan^2x)$: $f''(0)=0$.
$$P_2(x)=0+x+\frac02x^2=x.$$`,
  '11.33e': r`${TAY}

**Derivator i $a=-1$:**
- $f=\arctan x$: $f(-1)=-\frac\pi4$.
- $f'=\frac1{1+x^2}$: $f'(-1)=\frac12$.
- $f''=\frac{-2x}{(1+x^2)^2}$: $f''(-1)=\frac24=\frac12$.
- $f'''=\frac{6x^2-2}{(1+x^2)^3}$: $f'''(-1)=\frac48=\frac12$.

$$P_3(x)=-\frac\pi4+\frac12(x+1)+\frac{1/2}2(x+1)^2+\frac{1/2}{3!}(x+1)^3=-\frac\pi4+\frac12(x+1)+\frac14(x+1)^2+\frac1{12}(x+1)^3.$$
(Obs: $x-a=x-(-1)=x+1$.)`,
  '11.43': r`${STD}

**Entydighet:** Maclaurinutvecklingen är unik, så koefficienten framför $x^k$ måste vara $\frac{f^{(k)}(0)}{k!}$.
- $x$-termen saknas: $\frac{f'(0)}{1!}=0\Rightarrow f'(0)=0$.
- $x^5$-termen: $\frac{f^{(5)}(0)}{5!}=-\frac1{12}\Rightarrow f^{(5)}(0)=-\frac{120}{12}=-10$.`,
}
