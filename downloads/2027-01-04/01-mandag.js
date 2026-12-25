// Tech ABCs · Ugen fra 2027-01-04
// Mandag · Terminologi · Hvad er en IP-pakke og en router?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 01-mandag.js i terminalen, og tryk på Enter.
// Du skal se 198.51.100.8.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     data:"Hej"
// Skift det til
//     data:"Godmorgen"
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 01-mandag.js igen.

{
  const pakke = {til:"198.51.100.8", data:"Hej"}
  console.log(pakke.til)
}

// Nu står der 198.51.100.8.
// Du ændrede beskeden. Adressen står i feltet til, og det er den, vi viser.
// Prøv også at skifte til:"198.51.100.8"
// til til:"203.0.113.5". Gem og kør igen. Nu får du 203.0.113.5.
