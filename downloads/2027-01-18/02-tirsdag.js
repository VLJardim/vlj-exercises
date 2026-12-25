// Tech ABCs · Ugen fra 2027-01-18
// Tirsdag · 101 · Skift byen i et kald. Fik vi et svar?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 02-tirsdag.js i terminalen, og tryk på Enter.
// Du skal se /vejr?by=Ribe.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     "Ribe"
// Skift det til
//     "New York"
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 02-tirsdag.js igen.

{
  const url = new URL("https://eksempel.dk/vejr")
  url.searchParams.set("by","Ribe")
  console.log(url.pathname + url.search)
}

// Nu står der /vejr?by=New+York.
// Mellemrummet er blevet til et plus i adressen. Vi har kun bygget adressen.
// Vi har ikke sendt en forespørgsel.
