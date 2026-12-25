// Tech ABCs · Ugen fra 2027-01-11
// Mandag · Terminologi · Hvad er en TCP-port?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 01-mandag.js i terminalen, og tryk på Enter.
// Du skal se 443.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     console.log(mål.port)
// Skift det til
//     console.log(mål.ip)
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 01-mandag.js igen.

{
  const mål = {ip:"198.51.100.8", port:443}
  console.log(mål.port)
}

// Nu står der 198.51.100.8.
// Du bad om IP-adressen. Portnummeret står stadig i feltet port.
