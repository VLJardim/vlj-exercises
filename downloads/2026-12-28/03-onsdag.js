// Teknologiens ABC · Onsdag · Hvordan kan tre apps gå ned på én gang?
//
// Du prøver Facebook, Instagram og WhatsApp. Ingen af dem svarer.
// Vil det hjælpe at skifte til mobildata? Gæt, før du prøver.
// DNS hjælper med at finde adressen på en tjeneste. Her deler alle tre
// apps en vej til DNS. Vi ser kun på opslaget og ser bort fra gemte svar.
//
// Første gang? Følg LAES-MIG.txt i den udpakkede mappe.
// I VS Code vælger du Terminal > New Terminal. Skriv
//     node 03-onsdag.js
// Tryk på Enter. Du skal se
// Du bruger Wi-fi
// Facebook – ingen vej til DNS-serveren
// Instagram – ingen vej til DNS-serveren
// WhatsApp – ingen vej til DNS-serveren
//
// Linjer med // er forklaringer. Ret i koden herunder.
// Gem efter hver ændring med Ctrl+S (Mac: Cmd+S).
// Klik i terminalen, tryk pil op og så Enter for at køre igen.
// Prøv én ændring ad gangen, og behold den til næste forsøg.

const forbindelse = "Wi-fi"
const dnsKører = true
const ruteTilDNS = false

console.log("Du bruger", forbindelse)
for (const app of ["Facebook", "Instagram", "WhatsApp"]) {
  if (!dnsKører) {
    console.log(app, "– DNS-serveren er stoppet")
  } else if (!ruteTilDNS) {
    console.log(app, "– ingen vej til DNS-serveren")
  } else {
    console.log(app, "– adressen kan slås op")
  }
}

// 1. Skift "Wi-fi" til "Mobildata". Behold anførselstegnene.
// 2. Skift ruteTilDNS fra false til true.
// 3. Lad ruten være åben, og skift dnsKører fra true til false.
//
// Facit
// 1. Alle tre mangler stadig en vej til DNS-serveren.
// 2. Nu kan alle tre adresser slås op.
// 3. Nu er selve DNS-serveren stoppet. Det er en anden fejl.
//
// Løkken med for gentager samme tjek for hvert navn. Den 4. oktober 2021
// kørte Facebooks DNS-servere stadig, men ruterne til dem var trukket tilbage.
//
// Ekstra udfordring
// Sæt både dnsKører og ruteTilDNS til true. Kan du få opslagene til at
// lykkes for alle tre og bagefter lade kun Instagram fejle?
//
// Baggrund · https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/
