// Tech ABCs · Ugen fra 2027-01-25
// Onsdag · Case · Hvor står temperaturen i MET Norges vejrudsigt?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 03-onsdag.js i terminalen, og tryk på Enter.
// Du skal se 12:00Z · 0 celsius.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     details:{air_temperature:0}
// Skift det til
//     details:{}
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 03-onsdag.js igen.

{
  // Opdigtet prognose med et udsnit af MET Norges felter.
  const post = {time:"12:00Z", data:{instant:{details:{air_temperature:0}}}}
  const enheder = {air_temperature:"celsius"}
  const t = post.data.instant.details.air_temperature
  console.log(typeof t === "number" ? post.time + " · " + t + " " + enheder.air_temperature : "Mangler data")
}

// Nu står der Mangler data.
// Vi har fjernet temperaturen, men beholdt tidspunktet. Modellen bruger
// opdigtede tal og viser kun nogle af felterne fra MET Norge.

// Ugens udfordring
// Fjern temperaturen fra eksemplet. Kan din visning stadig skelne mellem nul
// og en manglende værdi?
//
// I MET Norges eksempel finder du temperaturen i air_temperature under
// instant og details. Tidspunktet står på posten, og enheden står i
// metadata.
// Kilde · https://docs.api.met.no/doc/ForecastJSON.html
