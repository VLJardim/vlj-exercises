// Tech ABCs · Ugen fra 2027-01-25
// Tirsdag · 101 · Find temperaturen. Er nul en måling?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 02-tirsdag.js i terminalen, og tryk på Enter.
// Du skal se 0 °C.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     const dage = [{grader:7},{grader:0}]
// Skift det til
//     const dage = [{grader:7},{}]
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 02-tirsdag.js igen.

{
  const dage = [{grader:7},{grader:0}]
  const t = dage[1].grader
  console.log(typeof t === "number" ? t + " °C" : "Mangler data")
}

// Nu står der Mangler data.
// Vi tæller fra 0, så dage[1] er den anden dag. Før stod der nul grader. Nu
// mangler selve feltet.
