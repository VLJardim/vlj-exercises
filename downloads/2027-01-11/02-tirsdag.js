// Tech ABCs · Ugen fra 2027-01-11
// Tirsdag · 101 · Skift porten. Hvad sker der med IP-adressen?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 02-tirsdag.js i terminalen, og tryk på Enter.
// Du skal se 198.51.100.8:443.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     const port = 443
// Skift det til
//     const port = 80
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 02-tirsdag.js igen.

{
  const ip = "198.51.100.8"
  const port = 443
  console.log(ip + ":" + port)
}

// Nu står der 198.51.100.8:80.
// Kun nummeret efter kolon blev ændret. Det er porten.
