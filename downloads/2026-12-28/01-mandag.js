// Tech ABCs · Ugen fra 2026-12-28
// Mandag · Terminologi · Hvad sker der, når jeg skriver en webadresse?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 01-mandag.js i terminalen, og tryk på Enter.
// Du skal se eksempel.dk.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     https://eksempel.dk/vejr
// Skift det til
//     https://eksempel.dk/kort
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 01-mandag.js igen.

{
  const url = new URL("https://eksempel.dk/vejr")
  console.log(url.hostname)
}

// Nu står der eksempel.dk.
// Du skiftede stien. Værtsnavnet er stadig det samme.
// Prøv også at skifte https://eksempel.dk/kort
// til https://andet.invalid/kort. Gem og kør igen. Nu får du andet.invalid.
