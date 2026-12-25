// Teknologiens ABC · Tirsdag · Hvorfor kan du se vejret uden net?
//
// Åbn vejrudsigten for Aarhus. Slå wi-fi og mobildata fra.
// Giv et point for hver opgave, du klarer uden net.
// 1. Gang 7 med 8 på lommeregneren.
// 2. Start en nedtælling på ti sekunder.
// 3. Tag et billede.
// 4. Åbn det i galleriet.
// 5. Hent en NY vejrudsigt for Aarhus. Tjek tidspunktet for opdateringen.
// Kan du ikke se, om den er ny? Skriv et spørgsmålstegn ved den.
// Slå forbindelserne til igen. Hvor mange point fik du?
// Her bruger vi opdigtede temperaturer. Hvad viser appen uden net?
//
// Første gang? Følg LAES-MIG.txt i den udpakkede mappe.
// I VS Code vælger du Terminal > New Terminal. Skriv
//     node 02-tirsdag.js
// Tryk på Enter. Du skal se
// Gemt fra tidligere: 8 °C
//
// Linjer med // er forklaringer. Ret i koden herunder.
// Gem efter hver ændring med Ctrl+S (Mac: Cmd+S).
// Klik i terminalen, tryk pil op og så Enter for at køre igen.
// Prøv én ændring ad gangen, og behold den til næste forsøg.

const gemt = 8
const ny = 11
const online = false

if (online) {
  console.log("Hentet nu:", ny, "°C")
} else if (gemt !== null) {
  console.log("Gemt fra tidligere:", gemt, "°C")
} else {
  console.log("Ingen vejrudsigt at vise.")
}

// 1. Skift gemt fra 8 til 0. Kan appen stadig vise en temperatur?
// 2. Skift gemt fra 0 til null. Det betyder, at der ingen kopi er.
// 3. Skift online fra false til true. Hvad viser appen nu?
//
// Facit
// 1. Gemt fra tidligere: 0 °C
// 2. Ingen vejrudsigt at vise.
// 3. Hentet nu: 11 °C
//
// En cache er en gemt kopi. Nul grader er en temperatur. Med testen
// gemt !== null spørger vi, om der overhovedet findes en værdi.
//
// Baggrund · https://developer.android.com/topic/architecture/data-layer/offline-first
