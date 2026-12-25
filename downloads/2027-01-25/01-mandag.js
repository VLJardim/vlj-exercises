// Tech ABCs · Ugen fra 2027-01-25
// Mandag · Terminologi · Hvad er et felt i JSON?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 01-mandag.js i terminalen, og tryk på Enter.
// Du skal se 0.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     {"grader":0}
// Skift det til
//     {"grader":7}
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 01-mandag.js igen.

{
  const vejr = JSON.parse('{"grader":0}')
  console.log(vejr.grader)
}

// Nu står der 7.
// Feltet hedder stadig grader. Kun tallet er ændret.
