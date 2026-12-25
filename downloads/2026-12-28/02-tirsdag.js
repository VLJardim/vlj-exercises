// Tech ABCs · Ugen fra 2026-12-28
// Tirsdag · 101 · Hvordan finder DNS en IP-adresse?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 02-tirsdag.js i terminalen, og tryk på Enter.
// Du skal se 192.0.2.1.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     const navn = "eksempel.dk"
// Skift det til
//     const navn = "vejr.invalid"
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 02-tirsdag.js igen.

{
  const tabel = {"eksempel.dk":"192.0.2.1"}
  const navn = "eksempel.dk"
  console.log(tabel[navn] ?? "Ukendt navn")
}

// Nu står der Ukendt navn.
// Tabellen spiller rollen som en lille telefonbog. Der står kun eksempel.dk
// i den.
