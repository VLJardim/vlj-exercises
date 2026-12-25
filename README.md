# Tech ABCs · Din første JavaScript-øvelse

Har du aldrig prøvet at kode? Begynd med **Webadresser og DNS**. Du skal bare få ét svar frem på skærmen og prøve at ændre én ting. Du kan læse koden direkte her på GitHub uden at installere noget. Hvis du vil prøve selv, så brug en computer og hent ugens ZIP.

| Uge fra | Emne | Med guide | Læs koden | | |
|---|---|---|---|---|---|
| 2026-12-28 | Webadresser og DNS | [Hent ZIP](https://raw.githubusercontent.com/VLJardim/vlj-exercises/main/downloads/2026-12-28.zip) | [Mandag](downloads/2026-12-28/01-mandag.js) | [Tirsdag](downloads/2026-12-28/02-tirsdag.js) | [Onsdag](downloads/2026-12-28/03-onsdag.js) |
| 2027-01-04 | IP-pakker og routere | [Hent ZIP](https://raw.githubusercontent.com/VLJardim/vlj-exercises/main/downloads/2027-01-04.zip) | [Mandag](downloads/2027-01-04/01-mandag.js) | [Tirsdag](downloads/2027-01-04/02-tirsdag.js) | [Onsdag](downloads/2027-01-04/03-onsdag.js) |
| 2027-01-11 | TCP og porte | [Hent ZIP](https://raw.githubusercontent.com/VLJardim/vlj-exercises/main/downloads/2027-01-11.zip) | [Mandag](downloads/2027-01-11/01-mandag.js) | [Tirsdag](downloads/2027-01-11/02-tirsdag.js) | [Onsdag](downloads/2027-01-11/03-onsdag.js) |
| 2027-01-18 | HTTP og fejlsvar | [Hent ZIP](https://raw.githubusercontent.com/VLJardim/vlj-exercises/main/downloads/2027-01-18.zip) | [Mandag](downloads/2027-01-18/01-mandag.js) | [Tirsdag](downloads/2027-01-18/02-tirsdag.js) | [Onsdag](downloads/2027-01-18/03-onsdag.js) |
| 2027-01-25 | JSON og temperaturer | [Hent ZIP](https://raw.githubusercontent.com/VLJardim/vlj-exercises/main/downloads/2027-01-25.zip) | [Mandag](downloads/2027-01-25/01-mandag.js) | [Tirsdag](downloads/2027-01-25/02-tirsdag.js) | [Onsdag](downloads/2027-01-25/03-onsdag.js) |

**Start med at pakke ZIP-filen ud.** I mappen ligger `LAES-MIG.txt` med en guide til lige præcis din uge og tre .js-filer, én til hver dag. Filen med endelsen `.js` er almindelig tekst med JavaScript-kode. Det er den, du skal redigere.

## Første gang på Windows eller Mac

### 1. Find mappen

- **Windows** · Åbn Overførsler i Stifinder. Højreklik på ZIP-filen, vælg **Udpak alle** og derefter **Udpak**.
- **Mac** · Åbn Overførsler i Finder. Dobbeltklik på ZIP-filen, hvis den ikke allerede er pakket ud.

Åbn den nye mappe. Står der stadig `.zip` eller `Temp` i stien til filen, arbejder du måske i en midlertidig kopi. Luk den, og åbn den udpakkede mappe i stedet.

### 2. Installér de to gratis programmer

| Program | Hvad bruger jeg det til? | Windows | Mac |
|---|---|---|---|
| [Node.js](https://nodejs.org/en/download) | Kører koden | Vælg **LTS** og **Windows Installer (.msi)**. Åbn filen, og følg vejledningen. | Vælg **LTS** og **macOS Installer (.pkg)**. Åbn filen, og følg vejledningen. |
| [Visual Studio Code](https://code.visualstudio.com/download) | Her læser og retter du koden | Vælg **Windows User Installer**, åbn installationsfilen, og følg vejledningen. | Pak den hentede fil ud, hvis det er nødvendigt, og træk Visual Studio Code til Programmer. |

LTS er den version af Node.js, der får support i længere tid. Behold standardvalgene. Du behøver ingen konto, udvidelser eller ekstra pakker. Har du allerede VS Code åbent, så luk programmet helt, og start det igen.

### 3. Åbn filen i VS Code

1. Vælg **File → Open Folder** (Filer → Åbn mappe). Vælg mappen, hvor både `LAES-MIG.txt` og ugens kode ligger.
2. Klik på 01-mandag.js i venstre side. Hvis du ser *Restricted Mode*, kan du læse filen først. Giv kun mapper, du stoler på, adgang.
3. Vælg **Terminal → New Terminal**. Nu åbner der et felt nederst. Det er her, du skriver kommandoerne. Selve koden står ovenover.
4. Skriv `node --version` i feltet nederst, og tryk på Enter. Ser du et versionsnummer, der begynder med `v`? Så er du klar.

### 4. Kør den første øvelse

Vælg én dag. Skriv kommandoen i terminalen, og tryk på Enter. Her er svarene for **Webadresser og DNS**. Andre uger har deres egne svar i LAES-MIG.txt.

| Dag | Kommando | Det ser du |
|---|---|---|
| Mandag | `node 01-mandag.js` | `eksempel.dk` |
| Tirsdag | `node 02-tirsdag.js` | `192.0.2.1` |
| Onsdag | `node 03-onsdag.js` | `Ingen rute` |

**“Ingen rute” er det rigtige svar i den tredje øvelse.** Der er ikke noget galt med din internetforbindelse. Koden bruger lokale eksempler.

### 5. Ret én ting, og se hvad der sker

Find linjen med `const url` i mandagens kode. Linjer med `//` er forklaringer, så dem kan du lade stå.

```js
const url = new URL("https://eksempel.dk/vejr")
```

Skift kun `/vejr` til `/kort`. Gem med **Ctrl+S** på Windows eller **Cmd+S** på Mac. Klik nederst i terminalen, tryk på **pil op** for at hente sidste kommando og så **Enter**.

Der står stadig `eksempel.dk` i terminalen. Det er meningen. Du har ændret stien, og det er værtsnavnet, koden viser. Prøv nu at ændre `eksempel.dk` til `andet.invalid` samme sted. Gem og kør igen. Nu skal du se `andet.invalid`.

De andre uger har samme opbygning. I hver fil viser jeg dig, hvad du skal ændre, og hvad du skal se i terminalen.

## Hvis du går i stå

- **“node is not recognized” eller “command not found”** · Genstart VS Code, og prøv `node --version` igen. Tjek installationen af Node.js.
- **“Cannot find module”** · Skriv `dir` på Windows eller `ls` på Mac. Hvis dagens fil mangler på listen, skal du åbne den rigtige mappe og en ny terminal. Tjek også filnavnet i kommandoen.
- **Filen hedder .js.txt** · Det er en oversigt med links. Brug ZIP-filen fra tabellen.
- **“SyntaxError”** · Tjek anførselstegn og parenteser. Fortryd med Ctrl+Z eller Cmd+Z, gem og kør igen.
- **Ingen ændring** · Har du gemt, kørt filen igen og kigget på den nyeste linje? Du kan altid pakke ZIP-filen ud i en ny mappe, hvis du vil starte forfra.

[Victor L. Jardim på Substack](https://vljardim.substack.com/)
