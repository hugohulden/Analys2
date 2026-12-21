import type { Lecture } from './lectures'

const r = String.raw

/**
 * Föreläsning 14–19 enligt lärarens anteckningar (inskannade sidor i public/forelasningar).
 * Samma metoder och exempel som på föreläsningen, så att övningarna löses på samma sätt.
 */
export const LECTURES_3: Record<string, Lecture> = {
  F14: {
    id: 'F14', pages: 12, sections: '§6.4 Komplexa polynomekvationer',
    keyPoints: [
      r`**Likhet mellan komplexa tal:** $VL=HL$ betyder $\operatorname{Re}(VL)=\operatorname{Re}(HL)$ **och** $\operatorname{Im}(VL)=\operatorname{Im}(HL)$. Ansätt $z=a+bi$ och jämför real- och imaginärdelar.`,
      r`**Grad 2, fall 1:** $q$ reellt och $p$ reellt eller rent imaginärt → **pq-formeln** direkt. Kom ihåg $\sqrt{-4}=i\sqrt4=2i$.`,
      r`**Grad 2, fall 2** ($z^2=u$, $u$ komplext): ansätt $z=a+bi$ → $a^2-b^2=\operatorname{Re}u$, $2ab=\operatorname{Im}u$ och **hjälpekvationen** $a^2+b^2=|u|$.`,
      r`**Grad 2, fall 3** (allmänt): **kvadratkomplettera** till $(z+\frac p2)^2=u$, sätt $w=z+\frac p2$, lös $w^2=u$ som i fall 2 och byt tillbaka.`,
      r`**Algebrans fundamentalsats:** varje icke-konstant polynom har ett komplext nollställe. Ett polynom av grad $n$ har **exakt $n$** nollställen räknat med multiplicitet.`,
      r`**Reella koefficienter:** är $\alpha$ en rot så är även $\bar\alpha$ en rot. ⚠️ Gäller **inte** om någon koefficient är icke-reell.`,
    ],
    notes: [
      { heading: 'Förra gången: polär form gör multiplikation enkel', body: r`$z=r(\cos\theta+i\sin\theta)=re^{i\theta}$ med $r=|z|$, $\theta=\arg z$. Exempel: $z=2e^{i\pi/6}=\sqrt3+i$ och $w=4e^{i\pi/3}=2+2\sqrt3i$ ger
$$zw=8e^{i(\frac\pi6+\frac\pi3)}=8e^{i\frac\pi2}=8i,\qquad\frac wz=\frac42e^{i(\frac\pi3-\frac\pi6)}=2e^{i\frac\pi6}=z.$$
Rita gärna: vid multiplikation **adderas** vinklarna. Specialfall: de Moivres formel $(re^{i\theta})^n=r^ne^{in\theta}$.` },
      { heading: 'Vad betyder likhet? Ekvationslösning med $\\bar z$', body: r`**Exempel:** lös $z+2\bar z=3+i$.

**Ansätt** $z=a+bi$ (vi vet att $z$ kan skrivas så; problemet blir att hitta de *reella* talen $a$ och $b$). Då är $\bar z=a-bi$ och
$$a+bi+2(a-bi)=3+i\iff 3a-bi=3+i.$$
För att likheten ska gälla måste $\operatorname{Re}(VL)=\operatorname{Re}(HL)$ och $\operatorname{Im}(VL)=\operatorname{Im}(HL)$:
$$\begin{cases}3a=3\\-b=1\end{cases}\iff\begin{cases}a=1\\b=-1\end{cases}\quad\Rightarrow\quad z=1-i.$$` },
      { heading: '§6.4 Grad 2, fall 1: pq-formeln', body: r`$z^2+pz+q=0$. Om $q$ är reellt och $p$ reellt **eller** imaginärt fungerar pq-formeln som vanligt.

**a)** $z^2-2z+5=0$: $z=1\pm\sqrt{1-5}=1\pm\sqrt{-4}=1\pm i\sqrt4=1\pm2i$. (Kontroll: $2i\cdot2i=-4$ och $(-2i)(-2i)=-4$.)

**b)** $z^2-6iz-10=0$: $z=3i\pm\sqrt{(3i)^2+10}=3i\pm\sqrt{-9+10}=3i\pm1$, alltså $z_1=1+3i$, $z_2=-1+3i$.` },
      { heading: 'Fall 2: $z^2=u$ med $u$ komplext (hjälpekvationen)', body: r`**Exempel:** $z^2+3-4i=0\iff z^2=-3+4i$. Vi har inte definierat vad roten ur ett komplext tal är, så vi använder ett trick.

**Ansätt** $z=a+bi$: $z^2=(a+bi)^2=a^2-b^2+2abi$. Ekvationen blir $a^2-b^2+2abi=-3+4i$, alltså
$$a^2-b^2=-3\ (\operatorname{Re}),\qquad 2ab=4\ (\operatorname{Im}).$$
**Hjälpekvation:** om $VL=HL$ måste $|VL|=|HL|$. $|z^2|=z\bar z=a^2+b^2$ och $|-3+4i|=\sqrt{9+16}=5$, så $a^2+b^2=5$.

$$\begin{cases}a^2+b^2=5&(1)\\a^2-b^2=-3&(2)\\2ab=4&(3)\end{cases}$$
$(1)+(2)$: $2a^2=2\iff a=\pm1$. $(3)$: $b=\frac2a$, så $a=1\Rightarrow b=2$ och $a=-1\Rightarrow b=-2$.

**Svar:** $z_1=1+2i$, $z_2=-1-2i$.` },
      { heading: 'Fall 3: kvadratkomplettering + variabelbyte', body: r`Med kvadratkomplettering kan vi nu lösa **alla** andragradsekvationer.

**Exempel:** $z^2+4z+2iz+6=0\iff z^2+(4+2i)z=-6$. Kvadratkomplettera:
$$z^2+2(2+i)z+(2+i)^2=-6+(2+i)^2\iff\big(z+(2+i)\big)^2=-6+4+4i+i^2=-3+4i.$$
**Sätt** $w=z+(2+i)$: $w^2=-3+4i$, som vi löste nyss: $w_1=1+2i$, $w_2=-1-2i$.

**Byt tillbaka:** $z=w-(2+i)$ ger $z_1=1+2i-(2+i)=-1+i$ och $z_2=-1-2i-(2+i)=-3-3i$.` },
      { heading: 'Allmänt om polynomekvationer', body: r`**Sats 6.2 (algebrans fundamentalsats).** Varje icke-konstant polynom med komplexa koefficienter har minst ett komplext nollställe. (Koefficienterna kan också vara reella, eftersom de reella talen ingår i de komplexa.)

Med **faktorsatsen** kan vi bryta ut faktorer en i taget: $p(z)=(z-\alpha_1)p_2(z)=(z-\alpha_1)(z-\alpha_2)p_3(z)=\dots=(z-\alpha_1)\cdots(z-\alpha_n)$.

**Sats 6.3.** Ett polynom av grad $n\ge1$ har precis $n$ nollställen, räknat med multiplicitet.

**Exempel:** $z^4-2z^3+10z^2=0\iff z^2(z^2-2z+10)=0$, så $z_1=z_2=0$ (dubbelrot) eller $z=1\pm\sqrt{1-10}=1\pm3i$.` },
      { heading: 'Reella koefficienter ger konjugerade rötter', body: r`I förra exemplet blev $z_4=\bar z_3$. Det är alltid så när polynomet har reella koefficienter:

**Sats 6.4.** Om $p(z)$ har **reella koefficienter** och $\alpha$ är ett nollställe, så är även $\bar\alpha$ ett nollställe.

**Exempel:** $z^3-5z^2+8z-6=0$ har rötterna $z=3$ och $z=1-i$. Grad 3 ger 3 rötter och reella koefficienter ger $\overline{1-i}=1+i$ som den saknade.

⚠️ Tricket fungerar **inte** om polynomet har någon icke-reell koefficient.` },
    ],
    examples: [
      { id: 'F14-e1', title: 'Ekvation med $\\bar z$', q: r`Lös $z+2\bar z=3+i$.`, steps: [r`**Ansätt** $z=a+bi$, då $\bar z=a-bi$: $a+bi+2a-2bi=3+i\iff3a-bi=3+i$.`, r`**Jämför** real- och imaginärdel: $3a=3$ och $-b=1$, så $a=1$, $b=-1$.`], answer: r`$z=1-i$`, checks: ["eq('(1-I)+2*(1+I)', '3+I')"] },
      { id: 'F14-e2', title: 'pq med imaginärt $p$', q: r`Lös $z^2-6iz-10=0$.`, steps: [r`$q=-10$ reellt och $p=-6i$ imaginärt → pq-formeln.`, r`$z=3i\pm\sqrt{(3i)^2+10}=3i\pm\sqrt{-9+10}=3i\pm1$.`], answer: r`$z_1=1+3i$, $z_2=-1+3i$`, checks: ["roots_ok('z**2-6*I*z-10', ['1+3*I','-1+3*I'])"] },
      { id: 'F14-e3', title: '$z^2=-3+4i$ med hjälpekvation', q: r`Lös $z^2+3-4i=0$.`, steps: [r`$z^2=-3+4i$. **Ansätt** $z=a+bi$: $a^2-b^2+2abi=-3+4i$.`, r`Re: $a^2-b^2=-3$. Im: $2ab=4$. **Hjälpekvation** $|z|^2=|{-3+4i}|$: $a^2+b^2=5$.`, r`Addera de två första: $2a^2=2\Rightarrow a=\pm1$, och $b=\frac2a=\pm2$ (samma tecken).`], answer: r`$z=\pm(1+2i)$`, checks: ["roots_ok('z**2+3-4*I', ['1+2*I','-1-2*I'])"] },
      { id: 'F14-e4', title: 'Kvadratkomplettering', q: r`Lös $z^2+4z+2iz+6=0$.`, steps: [r`$z^2+(4+2i)z=-6$. Lägg till $(2+i)^2$ på båda sidor: $\big(z+(2+i)\big)^2=-6+(2+i)^2=-3+4i$.`, r`**Sätt** $w=z+(2+i)$: $w^2=-3+4i$ ger $w=\pm(1+2i)$ (förra exemplet).`, r`**Byt tillbaka** $z=w-(2+i)$: $z_1=-1+i$, $z_2=-3-3i$.`], answer: r`$z_1=-1+i$, $z_2=-3-3i$`, checks: ["roots_ok('z**2+4*z+2*I*z+6', ['-1+I','-3-3*I'])"] },
      { id: 'F14-e5', title: 'Bryt ut och använd pq', q: r`Lös $z^4-2z^3+10z^2=0$.`, steps: [r`Bryt ut $z^2$: $z^2(z^2-2z+10)=0$.`, r`$z^2=0$ ger dubbelroten $z=0$. pq: $z=1\pm\sqrt{1-10}=1\pm3i$.`, r`4 rötter (med multiplicitet), precis som Sats 6.3 säger. $1-3i=\overline{1+3i}$ eftersom koefficienterna är reella.`], answer: r`$z_1=z_2=0$, $z_{3,4}=1\pm3i$`, checks: ["eq('(1+3*I)**4-2*(1+3*I)**3+10*(1+3*I)**2', 0)"] },
      { id: 'F14-e6', title: 'Konjugatroten', q: r`$z^3-5z^2+8z-6=0$ har rötterna $3$ och $1-i$. Lös ekvationen fullständigt.`, steps: [r`Grad 3 → 3 rötter. Två är kända.`, r`Polynomet har **reella koefficienter**, så $\overline{1-i}=1+i$ är också en rot.`], answer: r`$z_1=3$, $z_2=1-i$, $z_3=1+i$`, checks: ["roots_ok('z**3-5*z**2+8*z-6', ['3','1-I','1+I'])"] },
    ],
    quiz: [
      { id: 'F14-q1', area: 'komplexa-ekvationer', q: r`Hur löser man en ekvation som innehåller både $z$ och $\bar z$?`, a: r`Ansätt $z=a+bi$, förenkla och jämför: $\operatorname{Re}(VL)=\operatorname{Re}(HL)$, $\operatorname{Im}(VL)=\operatorname{Im}(HL)$.` },
      { id: 'F14-q2', area: 'komplexa-ekvationer', q: r`När får man använda pq-formeln direkt på $z^2+pz+q=0$?`, a: r`När $q$ är reellt och $p$ är reellt eller rent imaginärt.` },
      { id: 'F14-q3', area: 'komplexa-ekvationer', q: r`Vilket ekvationssystem ger $z^2=u$ efter ansatsen $z=a+bi$?`, a: r`$a^2-b^2=\operatorname{Re}u$, $2ab=\operatorname{Im}u$ och hjälpekvationen $a^2+b^2=|u|$.` },
      { id: 'F14-q4', area: 'komplexa-ekvationer', q: r`Hur hanterar man en allmän andragradsekvation med komplexa koefficienter?`, a: r`Kvadratkomplettera till $(z+\frac p2)^2=u$, sätt $w=z+\frac p2$, lös $w^2=u$ och byt tillbaka.` },
      { id: 'F14-q5', area: 'komplexa-ekvationer', q: r`Hur många rötter har en polynomekvation av grad $n$?`, a: r`Exakt $n$ stycken, räknat med multiplicitet (Sats 6.3).` },
      { id: 'F14-q6', area: 'komplexa-ekvationer', q: r`När är $\bar\alpha$ en rot om $\alpha$ är det?`, a: r`När polynomet har reella koefficienter (Sats 6.4). Inte annars!` },
    ],
  },
  F15: {
    id: 'F15', pages: 8, sections: '§6.4 forts. Polynomekvationer, binomiska ekvationer',
    keyPoints: [
      r`Varje polynom kan skrivas $p(z)=a_n(z-z_1)(z-z_2)\cdots(z-z_n)$ där $z_1,\dots,z_n$ är rötterna.`,
      r`**Känd rot + reella koefficienter:** ta med konjugatet, multiplicera ihop faktorerna och **polynomdividera** (liggande stolen) för att hitta resten.`,
      r`⚠️ Är någon koefficient icke-reell: använd **inte** konjugatet. Lös i stället med pq/kvadratkomplettering.`,
      r`**Binomisk ekvation** $z^n=u$: 1. $z=re^{i\theta}$. 2. $u$ på polär form. 3. $r^ne^{in\theta}=|u|e^{i\arg u}$. 4. **Identifiera** $r^n=|u|$ och $n\theta=\arg u+k\cdot2\pi$. 5. Lös. 6. Sätt ihop.`,
      r`$r=|u|^{1/n}$, $\theta=\frac{\arg u}n+k\frac{2\pi}n$, $k=0,1,\dots,n-1$. Glöm aldrig $+k\cdot2\pi$!`,
      r`Rötterna ligger **jämnt fördelade** på en cirkel med radie $|u|^{1/n}$ och medelpunkt i origo, med vinkeln $\frac{2\pi}n$ mellan grannar.`,
      r`**Memorera inte** formeln – gör stegen.`,
    ],
    notes: [
      { heading: 'Förra gången: grad 2', body: r`$z^2+pz+q=0$.
- $q$ reellt, $p$ reellt eller imaginärt: **pq-formeln**.
- Annars: **kvadratkomplettera** till $(z+\frac p2)^2=-q+\frac{p^2}4$. Kalla $w=z+\frac p2$ och $u=-q+\frac{p^2}4$.
- Lös $w^2=u$: ansätt $w=a+bi$, vilket ger systemet $a^2+b^2=|u|$, $a^2-b^2=\operatorname{Re}u$, $2ab=\operatorname{Im}u$. Sedan $z=w-\frac p2$.` },
      { heading: 'Allmänt om polynomekvationer', body: r`**Sats (omformulering av Sats 6.3).** Varje polynom $p(z)=a_nz^n+\dots+a_1z+a_0$ kan skrivas
$$p(z)=a_n(z-z_1)(z-z_2)\cdots(z-z_n)$$
där $z_1,\dots,z_n$ är rötterna till $p(z)=0$. Alltså exakt $n$ rötter räknat med multiplicitet, om vi tillåter komplexa rötter.

**Annan sats.** Om $a_0,\dots,a_n$ är **reella** och $p(w)=0$, så är även $p(\bar w)=0$.` },
      { heading: 'Exempel: känd rot och polynomdivision', body: r`$z^3+3z^2+4z+12=0$ har roten $z_1=2i$. Lös fullständigt.

Polynomet har reella koefficienter, så $z_2=\bar z_1=-2i$ är också en rot. Från faktorsatsen är
$$(z-2i)(z+2i)=z^2-(2i)^2=z^2+4$$
en faktor. **Liggande stolen:** $(z^3+3z^2+4z+12)/(z^2+4)=z+3$ utan rest. Alltså
$$z^3+3z^2+4z+12=(z^2+4)(z+3)=0\iff z^2=-4\text{ eller }z=-3.$$
**Svar:** $z_1=2i$, $z_2=-2i$, $z_3=-3$.` },
      { heading: '⚠️ När konjugatet inte är en rot', body: r`$z^2-4iz-3=0$ har roten $z_1=3i$. Polynomet har **inte** reella koefficienter, så vi kan inte dra slutsatsen att $-3i$ är en rot. Använd pq-formeln i stället:
$$z=2i\pm\sqrt{(2i)^2+3}=2i\pm\sqrt{-1}=2i\pm i\Rightarrow z_1=3i,\ z_2=i.$$
**Anm.** I allmänhet är det svårt att hitta rötterna till ekvationer av grad $>2$. Ibland kan man gissa en rot och faktorisera med polynomdivision, eller skriva om ekvationen på polär form och använda de Moivres formel.` },
      { heading: 'Binomiska ekvationer $z^n=u$', body: r`$u$ är ett givet komplext tal och $n$ ett positivt heltal. Löses med de Moivres formel:
1. **Sätt** $z=re^{i\theta}$ ⇒ $VL=z^n=r^ne^{in\theta}$.
2. **Skriv $u$ på polär form** ⇒ $HL=|u|e^{i\arg u}$.
3. **Skriv om:** $z^n=u\iff r^ne^{in\theta}=|u|e^{i\arg u}$.
4. **Identifiera absolutbelopp och argument:**
$$\begin{cases}r^n=|u|\\n\theta=\arg u+k\cdot2\pi,\ k\in\mathbb Z\end{cases}$$
⚠️ **Viktigt:** argumentet är inte entydigt, därför $+k\cdot2\pi$.
5. **Lös:** $r=|u|^{1/n}$, $\theta=\frac{\arg u}n+k\frac{2\pi}n$, $k=0,1,\dots,n-1$. (Vi behöver bara dessa; $k=n$ ger samma $z$ som $k=0$.)
6. **Sätt ihop** lösningarna: $z_{k+1}=|u|^{1/n}e^{i(\frac{\arg u}n+k\frac{2\pi}n)}$.

**OBS! Memorera inte**, gör stegen. Resultatet blir $n$ lösningar jämnt fördelade runt en cirkel med medelpunkt i origo.` },
      { heading: 'Exempel: $z^3=64i$', body: r`(1) $z=re^{i\theta}\Rightarrow z^3=r^3e^{i3\theta}$.
(2) $|64i|=64$, $\arg(64i)=\frac\pi2$ (pekar rakt upp), alltså $64i=64e^{i\pi/2}$.
(3) $r^3e^{i3\theta}=64e^{i\pi/2}$.
(4) $r^3=64$ och $3\theta=\frac\pi2+k\cdot2\pi$.
(5) $r=\sqrt[3]{64}=4$, $\theta=\frac\pi6+k\frac{2\pi}3$, $k=0,1,2$: $\theta=\frac\pi6,\ \frac{5\pi}6,\ \frac{3\pi}2$.
(6) $z_1=4e^{i\pi/6}=2\sqrt3+2i$, $z_2=4e^{i5\pi/6}=-2\sqrt3+2i$, $z_3=4e^{i3\pi/2}=-4i$.

Rita en cirkel med radie 4: rötterna ligger med $\frac{2\pi}3=120°$ mellan sig.` },
    ],
    examples: [
      { id: 'F15-e1', title: 'Känd rot, reella koefficienter', q: r`$z^3+3z^2+4z+12=0$ har roten $2i$. Lös fullständigt.`, steps: [r`Reella koefficienter ⇒ $-2i$ är också en rot. $(z-2i)(z+2i)=z^2+4$ är en faktor.`, r`Polynomdivision: $(z^3+3z^2+4z+12)/(z^2+4)=z+3$.`, r`$(z^2+4)(z+3)=0$ ger $z=\pm2i$ eller $z=-3$.`], answer: r`$z=2i,\ -2i,\ -3$`, checks: ["roots_ok('z**3+3*z**2+4*z+12', ['2*I','-2*I','-3'])"] },
      { id: 'F15-e2', title: 'Icke-reella koefficienter', q: r`$z^2-4iz-3=0$ har roten $3i$. Lös fullständigt.`, steps: [r`Koefficienten $-4i$ är inte reell, så $-3i$ behöver **inte** vara en rot.`, r`pq: $z=2i\pm\sqrt{(2i)^2+3}=2i\pm\sqrt{-1}=2i\pm i$.`], answer: r`$z_1=3i$, $z_2=i$`, checks: ["roots_ok('z**2-4*I*z-3', ['3*I','I'])"] },
      { id: 'F15-e3', title: 'Binomisk ekvation', q: r`Lös $z^3=64i$ och markera lösningarna i talplanet.`, steps: [r`$z=re^{i\theta}$, $64i=64e^{i\pi/2}$: $r^3e^{i3\theta}=64e^{i\pi/2}$.`, r`**Identifiera:** $r^3=64$, $3\theta=\frac\pi2+k\cdot2\pi$.`, r`$r=4$, $\theta=\frac\pi6+k\frac{2\pi}3$, $k=0,1,2$: $\frac\pi6,\frac{5\pi}6,\frac{3\pi}2$.`, r`$4e^{i\pi/6}=2\sqrt3+2i$, $4e^{i5\pi/6}=-2\sqrt3+2i$, $4e^{i3\pi/2}=-4i$. Jämnt fördelade på cirkeln med radie 4.`], answer: r`$z=2\sqrt3+2i,\ -2\sqrt3+2i,\ -4i$`, checks: ["roots_ok('z**3-64*I', ['2*sqrt(3)+2*I','-2*sqrt(3)+2*I','-4*I'])"] },
    ],
    quiz: [
      { id: 'F15-q1', area: 'komplexa-ekvationer', q: r`$p(z)$ har reella koefficienter och roten $2i$. Vilken faktor kan du dividera bort?`, a: r`$(z-2i)(z+2i)=z^2+4$.` },
      { id: 'F15-q2', area: 'komplexa-ekvationer', q: r`De sex stegen för $z^n=u$?`, a: r`1. $z=re^{i\theta}$. 2. $u$ polärt. 3. $r^ne^{in\theta}=|u|e^{i\arg u}$. 4. $r^n=|u|$, $n\theta=\arg u+2\pi k$. 5. Lös för $r,\theta$, $k=0..n-1$. 6. Sätt ihop.` },
      { id: 'F15-q3', area: 'komplexa-ekvationer', q: r`Varför måste man skriva $+k\cdot2\pi$ i steg 4?`, a: r`Argumentet är inte entydigt. Utan $+2\pi k$ får man bara en av de $n$ rötterna.` },
      { id: 'F15-q4', area: 'komplexa-geometri', q: r`Hur ligger lösningarna till $z^n=u$ i talplanet?`, a: r`Jämnt fördelade på en cirkel med radie $|u|^{1/n}$ kring origo, vinkeln $\frac{2\pi}n$ mellan grannar.` },
      { id: 'F15-q5', area: 'komplexa-ekvationer', q: r`$z^2-4iz-3=0$ har roten $3i$. Är $-3i$ en rot?`, a: r`Nej. Koefficienterna är inte reella. Rötterna är $3i$ och $i$.` },
    ],
  },
  F16: {
    id: 'F16', pages: 11, sections: '§15.2 DE av ordning 2: linjära homogena ekvationer',
    keyPoints: [
      r`**Enklaste fallet** $y''=f(x)$: integrera två gånger. Två godtyckliga konstanter ⇒ två villkor behövs för att bestämma dem.`,
      r`$y''+ay'+by=f(x)$ med konstanta $a,b$ är **homogen** om $f(x)=0$.`,
      r`**Ansats** $y=Ce^{rx}$ ger $Ce^{rx}(r^2+ar+b)=0$, alltså den **karakteristiska ekvationen** $r^2+ar+b=0$.`,
      r`**Två olika reella rötter:** $y=C_1e^{r_1x}+C_2e^{r_2x}$.`,
      r`**Reell dubbelrot** $r_1=r_2$: $y=C_1e^{r_1x}+C_2\,x\,e^{r_1x}$ (obs! $x$:et).`,
      r`**Komplexa rötter** $r=\alpha\pm i\beta$: $y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$.`,
      r`Begynnelsevillkor: sätt in $y(0)$ i $y$ och $y'(0)$ i $y'$ och lös ut $C_1$, $C_2$. Kontrollera gärna genom att sätta in lösningen.`,
    ],
    notes: [
      { heading: 'Enklaste fallet: $y\'\'=f(x)$', body: r`Löses genom att integrera två gånger.

**Exempel:** $s''=6x$ (t.ex. en bil som accelererar: $s$ = sträcka, $s'=v$ = fart, $s''=a$ = acceleration).
$$s'(x)=\int6x\,dx=3x^2+C_1,\qquad s(x)=\int(3x^2+C_1)\,dx=x^3+C_1x+C_2.$$
**Anm.** Allmänna lösningar till ekvationer av ordning 2 har **två** okända konstanter. Vi behöver två villkor (bivillkor/begynnelsevillkor) för att bestämma dem.` },
      { heading: 'Tillämpning: hinner du stanna för älgen?', body: r`Du kör i 15 m/s (54 km/h). En älg hoppar ut 25 m framför bilen. Du bromsar med $-8$ m/s² och har reaktionstiden 1 s.

Under reaktionstiden kör du 15 m, så det återstår 10 m. Låt $s(t)$ vara sträckan från att du börjar bromsa: $s''=-8$, $s(0)=0$, $s'(0)=15$.
$$s'=-8t+C_1,\ s'(0)=15\Rightarrow C_1=15;\qquad s=-4t^2+15t+C_2,\ s(0)=0\Rightarrow C_2=0.$$
Bilen står still när $s'(t)=0\iff t=\frac{15}8$ s. Då är $s(\frac{15}8)=\frac{15^2}{16}\approx14$ m $>10$ m. **Nej, du hinner inte stanna.**

I 10 m/s (36 km/h): 15 m kvar efter reaktionstiden, $s=-4t^2+10t$, stopp vid $t=\frac54$ och $s(\frac54)=\frac{25}4=6{,}25<15$. **Nu hinner du!** (Tänkvärt om man byter älg mot barn på en 30-väg.)` },
      { heading: 'Linjära ekvationer av ordning 2 med konstanta koefficienter', body: r`$$y''+ay'+by=f(x),\qquad a,b\text{ tal},\ f\text{ en känd funktion}.$$
Om $f(x)=0$ kallas ekvationen **homogen**.

**Exempel:** $y''-4y=0$, alltså $y''=4y$. Man ser att $y=e^{2x}$ är en lösning ($y''=4e^{2x}=4y$), och även $y=Ce^{2x}$ för godtyckligt $C$.

Det visar sig att $y=Ce^{rx}$ är en bra **ansats** även i det generella fallet $y''+ay'+by=0$. Med $y'=rCe^{rx}$, $y''=r^2Ce^{rx}$ blir ekvationen
$$Ce^{rx}(r^2+ar+b)=0.$$
$C=0$ är ointressant och $e^{rx}\ne0$, så
$$r^2+ar+b=0\qquad\text{(karakteristiska ekvationen)}.$$
Om $r_1,r_2$ löser den så är $Ce^{r_1x}$ och $Ce^{r_2x}$ lösningar, och även summan $C_1e^{r_1x}+C_2e^{r_2x}$.` },
      { heading: 'Sats 15.2 + 15.3: de tre fallen', body: r`Den karakteristiska ekvationen kan ha två olika reella rötter, en reell dubbelrot eller två komplexa rötter $\alpha\pm i\beta$. Den allmänna lösningen till $y''+ay'+by=0$ är:
- $r_1\ne r_2$ reella: $\;y=C_1e^{r_1x}+C_2e^{r_2x}$
- $r_1=r_2$ reell: $\;y=C_1e^{r_1x}+C_2\,x\,e^{r_1x}$ ← **obs!**
- $r_{1,2}=\alpha\pm i\beta$: $\;y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$

där $C_1,C_2$ är godtyckliga konstanter.

**Varför (överkurs)?** Komplexa fallet: $C_1e^{(\alpha+i\beta)x}+C_2e^{(\alpha-i\beta)x}=e^{\alpha x}\big((C_1+C_2)\cos\beta x+i(C_1-C_2)\sin\beta x\big)$, och man väljer $C_1,C_2$ så att koefficienterna blir reella. Dubbelrot: ansatsen $y_2=y_1u$ ger $u''=0$, alltså $u=Ax+B$ och därmed termen $xe^{r_1x}$.` },
      { heading: 'Exempel med begynnelsevillkor', body: r`$y''+2y'+y=0$, $y(0)=1$, $y'(0)=2$.

Karakteristisk ekvation $r^2+2r+1=0\iff(r+1)^2=0$, dubbelrot $r=-1$:
$$y=C_1e^{-x}+C_2xe^{-x}.$$
$y(0)=C_1=1$. $y'=-C_1e^{-x}+C_2e^{-x}-C_2xe^{-x}$ ger $y'(0)=C_2-C_1=C_2-1=2$, alltså $C_2=3$.

**Svar:** $y=e^{-x}+3xe^{-x}$. **Kontroll:** $y'=2e^{-x}-3xe^{-x}$, $y''=-5e^{-x}+3xe^{-x}$; $y''+2y'+y=0$ ✓.` },
    ],
    examples: [
      { id: 'F16-e1', title: 'Integrera två gånger', q: r`Bestäm den allmänna lösningen till $s''=6x$.`, steps: [r`$s'=\int6x\,dx=3x^2+C_1$.`, r`$s=\int(3x^2+C_1)\,dx=x^3+C_1x+C_2$.`], answer: r`$s=x^3+C_1x+C_2$`, checks: ["ode_ok('Derivative(y(x),x,x)-6*x', 'x**3+2*x+5')"] },
      { id: 'F16-e2', title: 'Älgen', q: r`$s''=-8$, $s(0)=0$, $s'(0)=15$. Hur lång bromssträcka blir det?`, steps: [r`$s'=-8t+15$, $s=-4t^2+15t$.`, r`Stopp när $s'=0$: $t=\frac{15}8$.`, r`$s(\frac{15}8)=-4\cdot\frac{225}{64}+\frac{225}8=\frac{225}{16}$.`], answer: r`$\frac{225}{16}\approx14$ m (mer än de 10 m som fanns kvar)`, checks: ["eq('-4*(Rational(15,8))**2+15*Rational(15,8)', 'Rational(225,16)')"] },
      { id: 'F16-e3', title: 'Två reella rötter', q: r`Lös $y''-4y'+3y=0$.`, steps: [r`Homogen, ordning 2 ⇒ karakteristisk ekvation $r^2-4r+3=0$.`, r`$r=2\pm\sqrt{4-3}=2\pm1$: $r_1=1$, $r_2=3$ (två skilda reella).`], answer: r`$y=C_1e^x+C_2e^{3x}$`, checks: ["ode_ok('Derivative(y(x),x,x)-4*Derivative(y(x),x)+3*y(x)', '2*exp(x)-5*exp(3*x)')"] },
      { id: 'F16-e4', title: 'Dubbelrot + begynnelsevillkor', q: r`Lös $y''+2y'+y=0$, $y(0)=1$, $y'(0)=2$.`, steps: [r`$r^2+2r+1=(r+1)^2=0$, $r=-1$ dubbelrot ⇒ $y=C_1e^{-x}+C_2xe^{-x}$.`, r`$y(0)=C_1=1$.`, r`$y'=-C_1e^{-x}+C_2e^{-x}-C_2xe^{-x}$, $y'(0)=C_2-C_1=2\Rightarrow C_2=3$.`], answer: r`$y=e^{-x}+3xe^{-x}$`, checks: ["ode_ok('Derivative(y(x),x,x)+2*Derivative(y(x),x)+y(x)', 'exp(-x)+3*x*exp(-x)')", "eq('diff(exp(-x)+3*x*exp(-x),x).subs(x,0)', 2)"] },
    ],
    quiz: [
      { id: 'F16-q1', area: 'de2-homogen', q: r`Vilken ansats ger den karakteristiska ekvationen?`, a: r`$y=Ce^{rx}$. Insättning ger $Ce^{rx}(r^2+ar+b)=0$.` },
      { id: 'F16-q2', area: 'de2-homogen', q: r`Allmän lösning om $r_1\ne r_2$ reella?`, a: r`$y=C_1e^{r_1x}+C_2e^{r_2x}$.` },
      { id: 'F16-q3', area: 'de2-homogen', q: r`Allmän lösning vid dubbelrot $r$?`, a: r`$y=C_1e^{rx}+C_2xe^{rx}$ (glöm inte $x$!).` },
      { id: 'F16-q4', area: 'de2-homogen', q: r`Allmän lösning om $r=\alpha\pm i\beta$?`, a: r`$y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$.` },
      { id: 'F16-q5', area: 'de2-homogen', q: r`Hur många villkor behövs för en DE av ordning 2?`, a: r`Två, eftersom den allmänna lösningen har två godtyckliga konstanter.` },
    ],
  },
  F17: {
    id: 'F17', pages: 14, sections: '§15.2 forts. Inhomogena ekvationer, partikulärlösning',
    keyPoints: [
      r`⚠️ Inhomogen ekvation ($f(x)\ne0$): det finns **ingen** karakteristisk ekvation "$r^2-6r+13=26r$".`,
      r`**Recept:** 1. Lös den homogena ekvationen → $y_h$ (två konstanter). 2. "Gissa fram" en **partikulärlösning** $y_p$ med en ansats som liknar högerledet. 3. $y=y_h+y_p$.`,
      r`**Ansatser:** polynom av grad $n$ → polynom av grad $n$; $k_1\sin kx+k_2\cos kx$ → $A\sin kx+B\cos kx$; $Ce^{kx}$ → $Ae^{kx}$; $p(x)e^{kx}$ → (polynom av samma grad)$\cdot e^{kx}$.`,
      r`Derivera $y_p$ två gånger, sätt in och **identifiera koefficienterna** (konstanter, $x$-termer, sin-termer, cos-termer var för sig).`,
      r`**Fungerar inte?** (Ekvationssystemet saknar lösning, t.ex. $0\cdot A=20$.) Då finns ansatsen redan i $y_h$: prova $y_p=x\cdot$(gamla ansatsen).`,
      r`Begynnelse- och randvillkor används **efter** att $y=y_h+y_p$ är klar.`,
      r`**Superposition:** löser $y_f$ med HL $f$ och $y_g$ med HL $g$, så löser $y_f+y_g$ med HL $f+g$.`,
    ],
    notes: [
      { heading: 'Förra gången + komplexa rötter', body: r`$y''+ay'+by=0$ löses med karakteristiska ekvationen $r^2+ar+b=0$ och de tre fallen ($r_1\ne r_2$, dubbelrot, $\alpha\pm i\beta$).

**Exempel:** $y''-6y'+13y=0$. $r^2-6r+13=0\iff r=3\pm\sqrt{9-13}=3\pm2i$, alltså $\alpha=3$, $\beta=2$ och
$$y=e^{3x}(C_1\cos2x+C_2\sin2x).$$` },
      { heading: 'Recept för $y\'\'+ay\'+by=f(x)$', body: r`$y''-6y'+13y=26x$ är **inhomogen** ($f(x)\ne0$). ⚠️ Den har **inte** någon karakteristisk ekvation i stil med $r^2-6r+13=26r$. Måste lösas på ett annat sätt:

1. **Lös den homogena ekvationen** $y''+ay'+by=0$ med karakteristisk ekvation. Kalla lösningen $y_h$. (Den ger alla lösningar till den homogena ekvationen och innehåller två godtyckliga konstanter.)
2. **"Gissa fram"** *en* funktion som löser den ursprungliga ekvationen. Den kallas **partikulärlösning** $y_p$ och innehåller 0 godtyckliga konstanter.
3. **Allmän lösning:** $y=y_h+y_p$.

När man gissar $y_p$ gör man en ansats som liknar högerledet. Är $f(x)=3x-x^2$ ansätter man $y_p=Ax^2+Bx+C$, deriverar två gånger, sätter in och ser vilka värden $A,B,C$ måste ha.` },
      { heading: 'Exempel: $y\'\'-6y\'+13y=26x$', body: r`**1.** $y_h=e^{3x}(C_1\cos2x+C_2\sin2x)$ (se ovan).

**2.** $HL=26x$ är ett polynom av grad 1 ⇒ ansats $y_p=Ax+B$, $y_p'=A$, $y_p''=0$. Insättning:
$$0-6A+13(Ax+B)=26x\iff13Ax+(13B-6A)=26x.$$
Jämför koefficienter: $13A=26$ (framför $x$) och $13B-6A=0$ (konstanter) ⇒ $A=2$, $B=\frac{12}{13}$.

**3.** $y=e^{3x}(C_1\cos2x+C_2\sin2x)+2x+\frac{12}{13}$.` },
      { heading: 'Lathund för gissning av $y_p$', body: r`1. **Ansätt $y_p$ av samma "typ" som $f(x)$:**
 a) $f$ polynom av grad $n$: $y_p=A_nx^n+\dots+A_1x+A_0$.
 b) $f=$ konstant$\cdot\sin kx+$konstant$\cdot\cos kx$: $y_p=A\sin kx+B\cos kx$ (**båda** termerna, även om bara en finns i HL).
 c) $f=$ konstant$\cdot e^{kx}$: $y_p=Ae^{kx}$.
 d) $f=p(x)e^{kx}$ med $p$ av grad $n$: $y_p=(A_nx^n+\dots+A_0)e^{kx}$. Osv.
2. **Derivera** $y_p$ två gånger och sätt in $y_p,y_p',y_p''$ i ekvationen för att få fram koefficienterna.
3. **Ibland funkar det inte!** Man kan få ett ekvationssystem som saknar lösning. Det händer t.ex. om ansatsen redan "finns med" i $y_h$. Testa då $y_p=x\cdot$(gamla ansatsen).` },
      { heading: 'Exempel: trigonometriskt HL', body: r`$y''-6y'+9y=6\cos3x$.

**1.** $r^2-6r+9=(r-3)^2=0$, $r=3$ dubbelrot ⇒ $y_h=C_1e^{3x}+C_2xe^{3x}$.

**2.** $f=$ konstant$\cdot\cos3x$ ⇒ $y_p=A\cos3x+B\sin3x$. Då $y_p'=-3A\sin3x+3B\cos3x$ och $y_p''=-9A\cos3x-9B\sin3x$. Insättning och förenkling ger
$$-18B\cos3x+18A\sin3x=6\cos3x.$$
Sinustermerna måste vara lika, likaså cosinustermerna: $18A=0$, $-18B=6$ ⇒ $A=0$, $B=-\frac13$.

**3.** $y=C_1e^{3x}+C_2xe^{3x}-\frac13\sin3x$.

**Randvärdesproblem:** samma ekvation, $0\le x\le\pi$, $y(0)=0$, $y(\pi)=1$ (värdet i start- och slutpunkt). $y(0)=C_1=0$ och $y(\pi)=C_2\pi e^{3\pi}=1\Rightarrow C_2=\frac1\pi e^{-3\pi}$, alltså $y=\frac x\pi e^{3(x-\pi)}-\frac13\sin3x$. (Läs exemplen med tillämpningar i boken s. 376–379 och 387.)` },
      { heading: 'Exponentiellt HL – och när ansatsen redan finns i $y_h$', body: r`**$y''+3y'-10y=12e^{4x}$**, $y_h=C_1e^{2x}+C_2e^{-5x}$. $e^{4x}$ är **inte** med i $y_h$, så $y_p=Ae^{4x}$: $16A+12A-10A=12\Rightarrow A=\frac23$. Allmän lösning $y=C_1e^{2x}+C_2e^{-5x}+\frac23e^{4x}$.

**$y''-y'-6y=20e^{-2x}$**, $y_h=C_1e^{3x}+C_2e^{-2x}$. Ansatsen $Ae^{-2x}$ är en lösning till den **homogena** ekvationen. Prövar man ändå får man $4A+2A-6A=0\cdot A=20$, som saknar lösning. Gör i stället ansatsen $y_p=Axe^{-2x}$:
$$y_p'=(A-2Ax)e^{-2x},\quad y_p''=(-4A+4Ax)e^{-2x}.$$
Insättning: $-5A+0\cdot Ax=20\Rightarrow A=-4$. **Svar:** $y=C_1e^{3x}+C_2e^{-2x}-4xe^{-2x}$.` },
      { heading: 'Varför ger $y_h+y_p$ den allmänna lösningen?', body: r`**Sats.** Om $y_f$ löser $y''+ay'+by=f(x)$ och $y_g$ löser $y''+ay'+by=g(x)$, så löser $y_f+y_g$ ekvationen $y''+ay'+by=f(x)+g(x)$.

**Bevis.** Addera ekvationerna: $(y_f+y_g)''+a(y_f+y_g)'+b(y_f+y_g)=f+g$. $\square$

I vårt fall löser $y_p$ ekvationen med HL $f(x)$ och $y_h$ ekvationen med HL $0$. Alltså löser $y_p+y_h$ ekvationen med HL $f(x)+0=f(x)$. (Användbart även i 15.50 och 15.51, högre nivå.)` },
    ],
    examples: [
      { id: 'F17-e1', title: 'Komplexa rötter', q: r`Lös $y''-6y'+13y=0$.`, steps: [r`$r^2-6r+13=0$: $r=3\pm\sqrt{9-13}=3\pm2i$.`, r`$\alpha=3$, $\beta=2$.`], answer: r`$y=e^{3x}(C_1\cos2x+C_2\sin2x)$`, checks: ["ode_ok('Derivative(y(x),x,x)-6*Derivative(y(x),x)+13*y(x)', 'exp(3*x)*(2*cos(2*x)-sin(2*x))')"] },
      { id: 'F17-e2', title: 'Polynom i HL', q: r`Lös $y''-6y'+13y=26x$.`, steps: [r`**1.** $y_h=e^{3x}(C_1\cos2x+C_2\sin2x)$.`, r`**2.** Grad 1 i HL ⇒ $y_p=Ax+B$: $-6A+13Ax+13B=26x$.`, r`$13A=26$, $13B-6A=0$ ⇒ $A=2$, $B=\frac{12}{13}$.`, r`**3.** $y=y_h+y_p$.`], answer: r`$y=e^{3x}(C_1\cos2x+C_2\sin2x)+2x+\frac{12}{13}$`, checks: ["ode_ok('Derivative(y(x),x,x)-6*Derivative(y(x),x)+13*y(x)-26*x', 'exp(3*x)*cos(2*x)+2*x+Rational(12,13)')"] },
      { id: 'F17-e3', title: 'Trigonometriskt HL', q: r`Lös $y''-6y'+9y=6\cos3x$.`, steps: [r`$(r-3)^2=0$ ⇒ $y_h=C_1e^{3x}+C_2xe^{3x}$.`, r`$y_p=A\cos3x+B\sin3x$; insättning ger $18A\sin3x-18B\cos3x=6\cos3x$.`, r`$A=0$, $B=-\frac13$.`], answer: r`$y=C_1e^{3x}+C_2xe^{3x}-\frac13\sin3x$`, checks: ["ode_ok('Derivative(y(x),x,x)-6*Derivative(y(x),x)+9*y(x)-6*cos(3*x)', 'exp(3*x)-2*x*exp(3*x)-sin(3*x)/3')"] },
      { id: 'F17-e4', title: 'Randvärdesproblem', q: r`Lös $y''-6y'+9y=6\cos3x$, $y(0)=0$, $y(\pi)=1$.`, steps: [r`Allmän lösning från förra exemplet: $y=C_1e^{3x}+C_2xe^{3x}-\frac13\sin3x$.`, r`$y(0)=C_1=0$.`, r`$y(\pi)=C_2\pi e^{3\pi}-\frac13\sin3\pi=C_2\pi e^{3\pi}=1\Rightarrow C_2=\frac{e^{-3\pi}}\pi$.`], answer: r`$y=\frac x\pi e^{3(x-\pi)}-\frac13\sin3x$`, checks: ["ode_ok('Derivative(y(x),x,x)-6*Derivative(y(x),x)+9*y(x)-6*cos(3*x)', 'x/pi*exp(3*(x-pi))-sin(3*x)/3')", "eq('(x/pi*exp(3*(x-pi))-sin(3*x)/3).subs(x,pi)', 1)"] },
      { id: 'F17-e5', title: 'Exponentiellt HL', q: r`Lös $y''+3y'-10y=12e^{4x}$ ($y_h=C_1e^{2x}+C_2e^{-5x}$).`, steps: [r`$e^{4x}$ finns inte i $y_h$ ⇒ $y_p=Ae^{4x}$, $y_p'=4Ae^{4x}$, $y_p''=16Ae^{4x}$.`, r`$16A+12A-10A=12\Rightarrow A=\frac23$.`], answer: r`$y=C_1e^{2x}+C_2e^{-5x}+\frac23e^{4x}$`, checks: ["ode_ok('Derivative(y(x),x,x)+3*Derivative(y(x),x)-10*y(x)-12*exp(4*x)', 'exp(2*x)+exp(-5*x)+2*exp(4*x)/3')"] },
      { id: 'F17-e6', title: 'Ansatsen finns i $y_h$', q: r`Lös $y''-y'-6y=20e^{-2x}$ ($y_h=C_1e^{3x}+C_2e^{-2x}$).`, steps: [r`$Ae^{-2x}$ löser den homogena ekvationen (ger $0\cdot A=20$). Ansätt i stället $y_p=Axe^{-2x}$.`, r`$y_p'=(A-2Ax)e^{-2x}$, $y_p''=(-4A+4Ax)e^{-2x}$.`, r`Insättning: $(-4A+4Ax)-(A-2Ax)-6Ax=-5A=20\Rightarrow A=-4$.`], answer: r`$y=C_1e^{3x}+C_2e^{-2x}-4xe^{-2x}$`, checks: ["ode_ok('Derivative(y(x),x,x)-Derivative(y(x),x)-6*y(x)-20*exp(-2*x)', 'exp(3*x)+exp(-2*x)-4*x*exp(-2*x)')"] },
    ],
    quiz: [
      { id: 'F17-q1', area: 'de2-partikular', q: r`De tre stegen för $y''+ay'+by=f(x)$?`, a: r`1. $y_h$ med karakteristisk ekvation. 2. Gissa $y_p$ med ansats som liknar HL. 3. $y=y_h+y_p$.` },
      { id: 'F17-q2', area: 'de2-partikular', q: r`Ansats om HL $=5\cos2x$?`, a: r`$y_p=A\cos2x+B\sin2x$ (båda termerna).` },
      { id: 'F17-q3', area: 'de2-partikular', q: r`Ansats om HL $=x^2+1$?`, a: r`$y_p=Ax^2+Bx+C$.` },
      { id: 'F17-q4', area: 'de2-partikular', q: r`Vad gör du om ekvationssystemet för $y_p$ saknar lösning?`, a: r`Ansatsen finns redan i $y_h$. Multiplicera med $x$: $y_p=x\cdot$(gamla ansatsen).` },
      { id: 'F17-q5', area: 'de2-partikular', q: r`När sätter man in begynnelsevillkoren?`, a: r`På den allmänna lösningen $y=y_h+y_p$, inte på $y_h$ ensam.` },
      { id: 'F17-q6', area: 'de2-partikular', q: r`Har $y''-6y'+13y=26x$ den karakteristiska ekvationen $r^2-6r+13=26r$?`, a: r`Nej! Karakteristisk ekvation finns bara för den homogena delen: $r^2-6r+13=0$.` },
    ],
  },
  F18: {
    id: 'F18', pages: 8, sections: '§11.1 Maclaurinutveckling, restterm, ordo',
    keyPoints: [
      r`Idé: approximera en "jobbig" funktion med ett **polynom** som har samma värde och samma derivator i $x=0$.`,
      r`**Maclaurinpolynomet av ordning $n$:** $P_n(x)=f(0)+f'(0)x+\frac{f''(0)}2x^2+\frac{f'''(0)}{3!}x^3+\dots+\frac{f^{(n)}(0)}{n!}x^n$.`,
      r`**Arbetsgång:** derivera $n$ gånger, sätt in $x=0$ i varje derivata, sätt in i formeln.`,
      r`$P_n$ är bara bra **nära** $x=0$ ($e^{10}\approx22000$ men $P_2(10)=61$).`,
      r`**Maclaurins formel (Sats 11.1):** $f(x)=P_n(x)+\frac{f^{(n+1)}(\xi)}{(n+1)!}x^{n+1}$ för något $\xi$ mellan 0 och $x$ (Lagranges restterm). Används för att **uppskatta felet**.`,
      r`**Svagare form:** $f(x)=P_n(x)+B(x)x^{n+1}$ där $B$ är begränsad nära 0. Eftersom $B(x)x^k\to0$ då $x\to0$ ($k>0$) är den perfekt för gränsvärden.`,
      r`**Ordo:** $O(x^n)$ betyder $B(x)x^n$. $O(x^n)+O(x^m)=O(x^m)$ om $m\le n$, $O(x^n)O(x^m)=O(x^{n+m})$, $x^mO(x^n)=O(x^{m+n})$. ⚠️ $O(x^n)-O(x^n)=O(x^n)$, **inte** 0.`,
    ],
    notes: [
      { heading: 'Grundidé: tangentlinjen', body: r`Ett sätt att approximera "jobbiga" funktioner är med polynom, som oftast är ganska trevliga. Enklaste (icke-triviala) sättet att approximera $f$ nära $x=0$ är **tangentlinjen**:
$$P_1(x)=\underbrace{f(0)}_{m\text{-värde}}+\underbrace{f'(0)}_{k\text{-värde}}x.$$
**Exempel:** $f(x)=e^{2x}$, $f'(x)=2e^{2x}$, så $f(0)=1$, $f'(0)=2$ och $P_1(x)=1+2x$.

$P_1$ uppfyller $P_1(0)=f(0)$ och $P_1'(0)=f'(0)$: samma funktionsvärde och samma förstaderivata i $x=0$.` },
      { heading: 'Bättre och bättre approximationer', body: r`Gör approximationen bättre genom att också kräva samma **andraderivata** i $x=0$:
$$P_2(x)=f(0)+f'(0)x+\frac{f''(0)}2x^2.$$
(Kontroll: $P_2'(x)=f'(0)+f''(0)x$ och $P_2''(x)=f''(0)$.) Och ännu bättre med samma tredjederivata:
$$P_3(x)=f(0)+f'(0)x+\frac{f''(0)}2x^2+\frac{f'''(0)}{2\cdot3}x^3,\ \text{osv.}$$

**Def 11.1 (Maclaurinpolynom).** Om $f$ är (minst) $n$ gånger deriverbar kring $x=0$ kallas
$$P_n(x)=f(0)+f'(0)x+\frac{f''(0)}2x^2+\frac{f^{(3)}(0)}{3!}x^3+\dots+\frac{f^{(n)}(0)}{n!}x^n$$
**Maclaurinpolynomet av ordning $n$** till $f$. (Kom ihåg: $n!=1\cdot2\cdot3\cdots n$.)` },
      { heading: 'Exempel: $e^x$ och $\\cos x$', body: r`**$e^x$:** alla derivator är $e^x$, så $f(0)=f'(0)=\dots=f^{(n)}(0)=1$ och
$$P_n(x)=1+x+\frac12x^2+\frac1{3!}x^3+\dots+\frac1{n!}x^n.$$
Större $n$ ger bättre approximation.

**$\cos x$, ordning 4:**
| Derivata | I $x=0$ |
|---|---|
| $f=\cos x$ | $f(0)=1$ |
| $f'=-\sin x$ | $f'(0)=0$ |
| $f''=-\cos x$ | $f''(0)=-1$ |
| $f'''=\sin x$ | $f'''(0)=0$ |
| $f^{(4)}=\cos x$ | $f^{(4)}(0)=1$ |

$$P_4(x)=1+0\cdot x+\frac{-1}2x^2+\frac0{3!}x^3+\frac1{4!}x^4=1-\frac12x^2+\frac1{24}x^4.$$

⚠️ Ger oftast bara en bra approximation **nära** $x=0$. För $e^x$ med $P_2=1+x+\frac{x^2}2$: $e^{10}\approx22\,000$ men $P_2(10)=61$. Däremot $e^{0{,}01}\approx1{,}0100502$ och $P_2(0{,}01)=1{,}01005$ (bra!).` },
      { heading: 'Lagranges restterm: hur stort är felet?', body: r`**Sats 11.1 (Maclaurins formel).** Antag att $f$ är deriverbar minst $n+1$ gånger nära $x=0$ med kontinuerliga derivator. Då är
$$f(x)=P_n(x)+\underbrace{\frac{f^{(n+1)}(\xi)}{(n+1)!}x^{n+1}}_{R_{n+1}(x)}$$
för **något** tal $\xi$ mellan 0 och $x$.
- $R_{n+1}(x)$ kallas **Lagranges restterm**.
- Vi vet inte *vilket* $\xi$ det är, bara att det existerar.

**Konsekvens:** felet när vi approximerar $f$ med $P_n$ är
$$|f(x)-P_n(x)|=\left|\frac{f^{(n+1)}(\xi)}{(n+1)!}\right||x|^{n+1},$$
och det **största** värdet av detta är intressant. Användbart i uppgift 11.6 och 11.7.` },
      { heading: 'Svagare form av resttermen', body: r`Hur $R_{n+1}$ ser ut i detalj är oftast inte så viktigt. Det viktiga är att om $f^{(n+1)}$ är kontinuerlig runt 0 så är $\frac{f^{(n+1)}(\xi)}{(n+1)!}$ **begränsad**. ($\xi$ ligger mellan 0 och $x$ och beror av $x$ på något komplicerat sätt.) Inför $B(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}$:
$$\boxed{f(x)=P_n(x)+B(x)x^{n+1}}$$
där $B$ är begränsad nära $x=0$. Detta kallas **Maclaurinutvecklingen av ordning $n$** till $f$.

**Varför är "begränsad" så viktigt?** $B$ sticker inte iväg mot $\pm\infty$, så $x^{n+1}$ "drar med" $B(x)$ till 0: $B(x)x^k\to0$ då $x\to0$ ($k>0$). Användbart när vi räknar **gränsvärden**:
$$\lim_{x\to0}\frac{\cos x-1}x=\lim_{x\to0}\frac{-\frac{x^2}2+\frac{x^4}{24}+B(x)x^5}x=\lim_{x\to0}\left(-\frac x2+\frac{x^3}{24}+B(x)x^4\right)=0.$$` },
      { heading: 'Ordonotation', body: r`Det är vanligt att skriva $O(x^n)$ ("stort ordo av $x^n$") i stället för $B(x)x^n$, där $B$ är begränsad nära $x=0$:
$$\cos x=1-\frac12x^2+\frac1{24}x^4+O(x^5),\qquad e^x=1+x+\frac12x^2+\dots+\frac1{n!}x^n+O(x^{n+1}).$$
**Räkneregler:**
- $O(x^n)+O(x^m)=O(x^m)$ om $m\le n$ (den lägsta potensen vinner)
- $O(x^n)\cdot O(x^m)=O(x^{n+m})$
- $-O(x^n)=O(x^n)$
- $x^m\cdot O(x^n)=O(x^{m+n})$
- ⚠️ $O(x^n)-O(x^n)=O(x^n)$ (det är två *olika* begränsade funktioner, så de tar inte ut varandra!)

Se pdf:en *storaO* på Canvas.` },
    ],
    examples: [
      { id: 'F18-e1', title: 'Tangentlinjen', q: r`Bestäm $P_1$ för $f(x)=e^{2x}$.`, steps: [r`$f(0)=e^0=1$, $f'(x)=2e^{2x}\Rightarrow f'(0)=2$.`, r`$P_1=f(0)+f'(0)x$.`], answer: r`$P_1(x)=1+2x$`, checks: ["series_ok('exp(2*x)', 1, '1+2*x')"] },
      { id: 'F18-e2', title: 'Maclaurinpolynom för $\\cos x$', q: r`Bestäm Maclaurinpolynomet av ordning 4 till $\cos x$.`, steps: [r`Derivator: $\cos x,-\sin x,-\cos x,\sin x,\cos x$. I $x=0$: $1,0,-1,0,1$.`, r`$P_4=1+0\cdot x+\frac{-1}2x^2+\frac0{3!}x^3+\frac1{4!}x^4$.`], answer: r`$P_4(x)=1-\frac{x^2}2+\frac{x^4}{24}$`, checks: ["series_ok('cos(x)', 4, '1-x**2/2+x**4/24')"] },
      { id: 'F18-e3', title: 'Gränsvärde med utveckling', q: r`Beräkna $\lim_{x\to0}\frac{\cos x-1}x$ med Maclaurinutveckling.`, steps: [r`$\cos x=1-\frac{x^2}2+\frac{x^4}{24}+B(x)x^5$, $B$ begränsad.`, r`$\frac{\cos x-1}x=-\frac x2+\frac{x^3}{24}+B(x)x^4$.`, r`Alla termer innehåller $x$ och $B$ är begränsad, så allt går mot 0.`], answer: r`$0$`, checks: ["lim_ok('(cos(x)-1)/x', 0, 0)"] },
    ],
    quiz: [
      { id: 'F18-q1', area: 'taylor-utveckling', q: r`Formeln för Maclaurinpolynomet av ordning $n$?`, a: r`$P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(0)}{k!}x^k=f(0)+f'(0)x+\frac{f''(0)}2x^2+\dots$` },
      { id: 'F18-q2', area: 'taylor-utveckling', q: r`Vilka två egenskaper har $P_1$ gemensamt med $f$ i $x=0$?`, a: r`Samma funktionsvärde och samma förstaderivata (det är tangentlinjen).` },
      { id: 'F18-q3', area: 'taylor-utveckling', q: r`Hur ser Lagranges restterm ut?`, a: r`$R_{n+1}(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}x^{n+1}$ för något $\xi$ mellan 0 och $x$.` },
      { id: 'F18-q4', area: 'taylor-gransvarde', q: r`Vad går $B(x)x^2$ mot då $x\to0$, om $B$ är begränsad?`, a: r`0. Begränsad gånger något som går mot 0 går mot 0.` },
      { id: 'F18-q5', area: 'taylor-utveckling', q: r`Vad är $O(x^3)-O(x^3)$?`, a: r`$O(x^3)$, inte 0! Det är två olika begränsade funktioner.` },
      { id: 'F18-q6', area: 'taylor-utveckling', q: r`Vad är $O(x^2)+O(x^5)$?`, a: r`$O(x^2)$. Lägsta potensen vinner.` },
    ],
  },
  F19: {
    id: 'F19', pages: 13, sections: '§11.1–11.2 Entydighet och standardutvecklingar, §11.4 Taylor, §11.3 Maclaurinserier',
    keyPoints: [
      r`**Använd formelbladet:** $e^x$, $\sin x$, $\cos x$, $\ln(1+x)$, $(1+x)^k$, $\arctan x$ behöver inte deriveras fram.`,
      r`**Gränsvärden:** ersätt funktionerna med utvecklingar, förenkla och låt resttermerna ($B(x)x^k$) gå mot 0. **Nämnarens grad** visar vilken ordning som behövs.`,
      r`För få termer ger "$\lim B(x)=???$". Det går aldrig att ta med för många.`,
      r`**Variabelbyte:** $\sin(x^2)$: utveckla $\sin t$ och sätt $t=x^2$.`,
      r`**Produkt:** 1. Utveckla varje faktor till rätt ordning. 2. Multiplicera ihop. 3. Behåll termer av grad $\le n$, klumpa ihop resten till en restterm.`,
      r`**Taylorpolynom kring $x=a$:** $P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k$.`,
      r`**Maclaurinserier:** $e^x=\sum\frac{x^k}{k!}$, $\sin x=\sum(-1)^k\frac{x^{2k+1}}{(2k+1)!}$, $\cos x=\sum(-1)^k\frac{x^{2k}}{(2k)!}$ för alla $x$. Känn igen dem för att beräkna summor.`,
    ],
    notes: [
      { heading: 'Maclaurinpolynom och -utveckling för $\\sin x$', body: r`**Ordning 5 till $\sin x$:** derivatorna $\sin,\cos,-\sin,-\cos,\sin,\cos$ ger i $x=0$ värdena $0,1,0,-1,0,1$:
$$P_5(x)=0+1\cdot x+\frac02x^2+\frac{-1}{3!}x^3+\frac0{4!}x^4+\frac1{5!}x^5=x-\frac{x^3}{3!}+\frac{x^5}{5!}.$$
Det kan vi även få direkt från **formelbladet**, där det står $\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots+(-1)^k\frac{x^{2k+1}}{(2k+1)!}+\dots$ ($(-1)^k\frac{x^{2k+1}}{(2k+1)!}$ säger hur term nummer $2k+1$ ser ut).

**Maclaurinutvecklingen** av ordning $n$ är $f(x)=P_n(x)+R_{n+1}(x)$, och oftast räcker resttermen på formen $B(x)x^{n+1}$:
$$\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}+B(x)x^6.$$
**Anm.** $f^{(6)}(0)=-\sin0=0$, så man kan även skriva $B(x)x^7$ (med ett annat $B$; vi räknar med $B(x)$ ungefär som med godtyckliga konstanter $C$).` },
      { heading: 'Gränsvärden: vilken ordning behövs?', body: r`**Exempel:** $\lim_{x\to0}\frac{\sin x-x}{x^3}$ är av typen $\frac{0-0}{0^3}$. Testa att ersätta $\sin x$ med en Maclaurinutveckling. I nämnaren står ett polynom av grad 3, så vi behöver antagligen ordning 3:
$$\sin x=x-\frac{x^3}{3!}+B(x)x^5\quad(\text{ingen term av ordning 4 för }\sin x).$$
$$\lim_{x\to0}\frac{x-\frac{x^3}{3!}+B(x)x^5-x}{x^3}=\lim_{x\to0}\left(-\frac1{3!}+B(x)x^2\right)=-\frac16,$$
eftersom $B$ är begränsad och $x^2\to0$.

**För få termer.** $\lim_{x\to0}\frac{\sqrt{1+x}-1-\frac12x}{x^2}$. Formelbladet: $(1+x)^k=1+kx+\frac{k(k-1)}{2!}x^2+B(x)x^3$, så $\sqrt{1+x}=1+\frac12x+\frac{\frac12(-\frac12)}2x^2+B(x)x^3$.
- Chansar vi på ordning 1: $\sqrt{1+x}=1+\frac12x+B(x)x^2$ ger $\lim\frac{B(x)x^2}{x^2}=\lim B(x)=\ ???$. Vi vet bara att $B$ är begränsad, inte vad den går mot.
- Ordning 2: $\lim\frac{-\frac18x^2+B(x)x^3}{x^2}=\lim\left(-\frac18+B(x)x\right)=-\frac18$.

**Anm.** Man kan aldrig ta med *för många* termer, men det kan hända att man tar med för få.` },
      { heading: 'Nya utvecklingar från formelbladet (entydighet)', body: r`**Variabelbyte:** ordning 6 till $\sin(x^2)$. Jobbigt att derivera! Sätt $t=x^2$:
$$\sin t=t-\frac{t^3}{3!}+\frac{t^5}{5!}+B(t)t^7\ \Rightarrow\ \sin(x^2)=x^2-\frac{x^6}{3!}+\underbrace{\frac{x^{10}}{5!}+B(x^2)x^{14}}_{B_1(x)x^{10}}=x^2-\frac{x^6}{3!}+B_1(x)x^{10}$$
där $B_1(x)=\frac1{5!}+B(x^2)x^4$ är begränsad nära 0.

**Produkt:** ordning 3 till $\cos x\cdot\ln(1+x)$.
1. Utvecklingar av ordning 3 (formelbladet): $\cos x=1-\frac{x^2}{2!}+B_1(x)x^4$, $\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3+B_2(x)x^4$.
2. Multiplicera ihop (utan att tänka alltför mycket på resttermerna):
$$1\cdot x+1\cdot\left(-\frac{x^2}2\right)+1\cdot\frac{x^3}3-\frac{x^2}{2!}\cdot x+(\text{termer av grad}>3).$$
3. Behåll termerna av grad $\le3$ och klumpa ihop resten i en restterm:
$$\cos x\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\frac{x^3}2+B(x)x^4=x-\frac{x^2}2-\frac{x^3}6+B(x)x^4.$$` },
      { heading: '§11.4 Taylorutveckling', body: r`Samma idé men kring en annan punkt än 0, t.ex. $x=1$. Tangentlinjen i $x=1$ är $y=f(1)+f'(1)(x-1)$. Analogt med Maclaurin räknar vi derivator i $x=1$ och multiplicerar den $i$:te derivatan $f^{(i)}(1)$ med $\frac{(x-1)^i}{i!}$. Det behöver inte vara $x=1$, utan vilket tal $a\in D_f$ som helst.

**Def.** Taylorpolynomet av ordning $n$ för $f$ i punkten $a$:
$$P_n(x)=f(a)+f'(a)(x-a)+\frac{f''(a)}2(x-a)^2+\frac{f^{(3)}(a)}{3!}(x-a)^3+\dots+\frac{f^{(n)}(a)}{n!}(x-a)^n.$$
Resttermen kan anges som $B(x)(x-a)^{n+1}$ där $B$ är begränsad nära $x=a$.

**Exempel:** ordning 3 till $\ln x$ kring $x=1$. $f(1)=0$; $f'=\frac1x\Rightarrow1$; $f''=-\frac1{x^2}\Rightarrow-1$; $f'''=\frac2{x^3}\Rightarrow2$.
$$P_3(x)=0+1\cdot(x-1)+\frac{-1}2(x-1)^2+\frac2{3!}(x-1)^3=(x-1)-\frac12(x-1)^2+\frac13(x-1)^3.$$` },
      { heading: '§11.3 Maclaurinserier', body: r`$P_n(x)=\frac{f(0)}{0!}x^0+\frac{f'(0)}{1!}x^1+\dots=\sum_{k=0}^n\frac{f^{(k)}(0)}{k!}x^k$ (med $0!=1$ och $x^0=1$), och $f(x)=P_n(x)+R_{n+1}(x)$.

Låter vi $n\to\infty$ får vi en **serie** (summa av oändligt många termer), $\sum_{k=0}^\infty\frac{f^{(k)}(0)}{k!}x^k$, som kallas **Maclaurinserien** för $f$. (Vi tar med oändligt många termer och slutar aldrig derivera.) För de $x$ där resttermen $R_{n+1}(x)\to0$ då $n\to\infty$ gäller
$$f(x)=\sum_{k=0}^\infty\frac{f^{(k)}(0)}{k!}x^k.$$
För $e^x$, $\sin x$, $\cos x$ gäller det för **alla** $x\in\mathbb R$:
$$e^x=\sum_{k=0}^\infty\frac{x^k}{k!},\quad\sin x=\sum_{k=0}^\infty(-1)^k\frac{x^{2k+1}}{(2k+1)!},\quad\cos x=\sum_{k=0}^\infty(-1)^k\frac{x^{2k}}{(2k)!}.$$
För $\ln(1+x)$, $(1+x)^k$, $\arctan x$ gäller det bara nära $x=0$ (boken s. 272).

Med detta kan vi räkna ut exakta värdet av vissa "oändliga" summor. Det fungerar på liknande sätt med Taylorutveckling.` },
    ],
    examples: [
      { id: 'F19-e1', title: 'Gränsvärde, rätt ordning', q: r`Beräkna $\lim_{x\to0}\frac{\sin x-x}{x^3}$.`, steps: [r`Nämnaren har grad 3 ⇒ utveckla $\sin x$ till ordning 3: $\sin x=x-\frac{x^3}{3!}+B(x)x^5$.`, r`$\frac{x-\frac{x^3}6+B(x)x^5-x}{x^3}=-\frac16+B(x)x^2$.`, r`$B(x)x^2\to0$ eftersom $B$ är begränsad.`], answer: r`$-\frac16$`, checks: ["lim_ok('(sin(x)-x)/x**3', 0, '-1/6')"] },
      { id: 'F19-e2', title: 'Variabelbyte', q: r`Bestäm Maclaurinutvecklingen av ordning 6 till $\sin(x^2)$.`, steps: [r`$\sin t=t-\frac{t^3}{3!}+\frac{t^5}{5!}+B(t)t^7$, sätt $t=x^2$.`, r`$\sin(x^2)=x^2-\frac{x^6}{3!}+\frac{x^{10}}{5!}+B(x^2)x^{14}$.`, r`Termerna från $x^{10}$ och uppåt klumpas ihop: $B_1(x)x^{10}$.`], answer: r`$\sin(x^2)=x^2-\frac{x^6}6+B_1(x)x^{10}$`, checks: ["series_ok('sin(x**2)', 9, 'x**2-x**6/6')"] },
      { id: 'F19-e3', title: 'Produkt av utvecklingar', q: r`Bestäm Maclaurinutvecklingen av ordning 3 till $\cos x\ln(1+x)$.`, steps: [r`**1.** $\cos x=1-\frac{x^2}2+B_1x^4$, $\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3+B_2x^4$.`, r`**2.** Multiplicera: $x-\frac{x^2}2+\frac{x^3}3-\frac{x^3}2+$ (grad $>3$).`, r`**3.** $\frac13-\frac12=-\frac16$.`], answer: r`$x-\frac{x^2}2-\frac{x^3}6+B(x)x^4$`, checks: ["series_ok('cos(x)*log(1+x)', 3, 'x-x**2/2-x**3/6')"] },
      { id: 'F19-e4', title: 'För få termer', q: r`Beräkna $\lim_{x\to0}\frac{\sqrt{1+x}-1-\frac12x}{x^2}$.`, steps: [r`Nämnaren har grad 2 ⇒ ordning 2: $\sqrt{1+x}=1+\frac12x+\frac{\frac12(-\frac12)}2x^2+B(x)x^3=1+\frac x2-\frac{x^2}8+B(x)x^3$.`, r`Täljaren blir $-\frac{x^2}8+B(x)x^3$, så kvoten är $-\frac18+B(x)x\to-\frac18$.`, r`(Med ordning 1 hade man fått $\lim B(x)$, som man inte vet något om.)`], answer: r`$-\frac18$`, checks: ["lim_ok('(sqrt(1+x)-1-x/2)/x**2', 0, '-1/8')"] },
      { id: 'F19-e5', title: 'Taylorpolynom kring $x=1$', q: r`Bestäm Taylorpolynomet av ordning 3 till $\ln x$ kring $x=1$.`, steps: [r`$f(1)=0$, $f'(1)=1$, $f''(1)=-1$, $f'''(1)=2$.`, r`$P_3=(x-1)+\frac{-1}2(x-1)^2+\frac2{3!}(x-1)^3$.`], answer: r`$(x-1)-\frac12(x-1)^2+\frac13(x-1)^3$`, checks: ["taylor_ok('log(x)', 1, 3, '(x-1)-(x-1)**2/2+(x-1)**3/3')"] },
      { id: 'F19-e6', title: 'Summa med sinusserien', q: r`Beräkna $\frac\pi2-\frac{\pi^3}{2^33!}+\frac{\pi^5}{2^55!}-\frac{\pi^7}{2^77!}+\dots$`, steps: [r`Skriv om: $\frac{(\pi/2)^1}{1!}-\frac{(\pi/2)^3}{3!}+\frac{(\pi/2)^5}{5!}-\dots=\sum_{k=0}^\infty(-1)^k\frac{(\pi/2)^{2k+1}}{(2k+1)!}$.`, r`Det är Maclaurinserien för $\sin x$ med $x=\frac\pi2$.`], answer: r`$\sin\frac\pi2=1$`, checks: ["eq('Sum((-1)**k*(pi/2)**(2*k+1)/factorial(2*k+1),(k,0,oo)).doit()', 1)"] },
      { id: 'F19-e7', title: 'Summor med $e^x$ och $\\cos x$', q: r`Beräkna a) $\sum_{k=0}^\infty\frac{3^k}{k!}$ b) $\sum_{k=0}^\infty(-1)^{k+1}\frac{\pi^{2k}}{4^{2k}(2k)!}$.`, steps: [r`**a)** $\sum\frac{x^k}{k!}=e^x$ med $x=3$.`, r`**b)** $(-1)^{k+1}=(-1)(-1)^k$ och $\frac{\pi^{2k}}{4^{2k}}=\left(\frac\pi4\right)^{2k}$, så summan är $-\sum(-1)^k\frac{(\pi/4)^{2k}}{(2k)!}=-\cos\frac\pi4$.`], answer: r`a) $e^3$ b) $-\frac1{\sqrt2}$`, checks: ["eq('Sum(3**k/factorial(k),(k,0,oo)).doit()', 'exp(3)')", "eq('Sum((-1)**(k+1)*pi**(2*k)/(4**(2*k)*factorial(2*k)),(k,0,oo)).doit()', '-1/sqrt(2)')"] },
    ],
    quiz: [
      { id: 'F19-q1', area: 'taylor-gransvarde', q: r`Hur vet du vilken ordning du ska utveckla till i ett gränsvärde?`, a: r`Titta på nämnarens grad (efter förenkling). Har nämnaren $x^3$ behöver täljaren utvecklas till minst ordning 3.` },
      { id: 'F19-q2', area: 'taylor-gransvarde', q: r`Vad händer om du tar med för få termer?`, a: r`Du får något i stil med $\lim B(x)$, som du inte vet något om. Ta med en term till.` },
      { id: 'F19-q3', area: 'taylor-utveckling', q: r`Hur får du utvecklingen av $e^{-x^2}$ utan att derivera?`, a: r`Variabelbyte: $e^t=1+t+\frac{t^2}2+\dots$ med $t=-x^2$.` },
      { id: 'F19-q4', area: 'taylor-utveckling', q: r`Tre steg för att utveckla en produkt?`, a: r`1. Utveckla varje faktor till rätt ordning. 2. Multiplicera ihop. 3. Behåll grad $\le n$, klumpa resten i en restterm.` },
      { id: 'F19-q5', area: 'taylor-utveckling', q: r`Taylorpolynomet kring $x=a$?`, a: r`$P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k$.` },
      { id: 'F19-q6', area: 'taylor-serier', q: r`Vad är $\sum_{k=0}^\infty\frac{x^k}{k!}$, $\sum(-1)^k\frac{x^{2k+1}}{(2k+1)!}$ och $\sum(-1)^k\frac{x^{2k}}{(2k)!}$?`, a: r`$e^x$, $\sin x$ och $\cos x$ (för alla $x$).` },
    ],
  },
}
