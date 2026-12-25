// Tech ABCs · Ugen fra 2026-12-28
// Onsdag · Case · Hvorfor kunne man ikke nå Facebooks DNS-servere?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 03-onsdag.js i terminalen, og tryk på Enter.
// Du skal se Ingen rute.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     const kanNåServer = false
// Skift det til
//     const kanNåServer = true
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 03-onsdag.js igen.

{
  const kanNåServer = false
  const tabel = {"eksempel.dk":"192.0.2.1"}
  const navn = "vejr.invalid"
  console.log(kanNåServer ? (tabel[navn] ?? "Ukendt navn") : "Ingen rute")
}

// Nu står der Ukendt navn.
// Nu kan vi nå tabellen og se, at navnet mangler. Før var der ingen vej hen
// til den. En rigtig fejlbesked fortæller os ikke nødvendigvis hvorfor.

// Ugens udfordring
// Få modellen til at skrive »Ukendt navn«. Hvad skal være på plads, før du
// kan slå navnet op?
//
// Facebook forklarede, at deres DNS-servere stadig kørte den 4. oktober
// 2021, men at ruterne til dem var trukket tilbage.
// Kilde · https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/
