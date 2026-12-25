// Tech ABCs · Ugen fra 2027-01-18
// Mandag · Terminologi · Hvad er et HTTP-svar?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 01-mandag.js i terminalen, og tryk på Enter.
// Du skal se 502.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     const svar = {status:502}
// Skift det til
//     const svar = {status:200}
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 01-mandag.js igen.

{
  const svar = {status:502}
  console.log(svar.status)
}

// Nu står der 200.
// 200 betyder her, at det gik godt. Både 200 og 502 er svar.
