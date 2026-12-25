// Tech ABCs · Ugen fra 2027-01-04
// Onsdag · Case · Hvordan havnede YouTubes pakker det forkerte sted?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 03-onsdag.js i terminalen, og tryk på Enter.
// Du skal se B.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     const match = [{bit:22, via:"A"}, {bit:24, via:"B"}]
// Skift det til
//     const match = [{bit:22, via:"A"}]
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 03-onsdag.js igen.

{
  // Begge ruter matcher allerede samme destination. Flere præfiksbit giver et snævrere match.
  const match = [{bit:22, via:"A"}, {bit:24, via:"B"}]
  const valgt = match.sort((a,b) => b.bit - a.bit)[0]
  console.log(valgt.via)
}

// Nu står der A.
// Begge ruter passede. B var mere præcis, fordi 24 bit angav en mindre
// gruppe adresser end 22 bit. Nu er kun A tilbage.

// Ugens udfordring
// Fjern den mest specifikke rute. Hvor sender routeren nu pakken hen?
//
// RIPE NCC viste, hvordan en mere specifik rute fra Pakistan Telecom i 2008
// førte trafik til en del af YouTubes adresser på afveje.
// Kilde · https://ripe56.ripe.net/presentations/Refice-YouTube_Prefix_Hijacking.pdf
