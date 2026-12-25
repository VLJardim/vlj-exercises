// Tech ABCs · Ugen fra 2027-01-04
// Tirsdag · 101 · Hvor sender routeren pakken hen?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 02-tirsdag.js i terminalen, og tryk på Enter.
// Du skal se Router B.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     const mål = "198.51.100.8"
// Skift det til
//     const mål = "203.0.113.5"
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 02-tirsdag.js igen.

{
  const ruter = {"198.51.100.8":"Router B"}
  const mål = "198.51.100.8"
  console.log(ruter[mål] ?? "Standardrute")
}

// Nu står der Standardrute.
// Routeren har ingen særlig vej til den nye adresse i vores tabel. Så bruger
// den standardruten.
