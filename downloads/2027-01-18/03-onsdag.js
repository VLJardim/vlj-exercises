// Tech ABCs · Ugen fra 2027-01-18
// Onsdag · Case · Hvem svarede med 502, da Cloudflare gik ned?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 03-onsdag.js i terminalen, og tryk på Enter.
// Du skal se HTTP 502.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     const svar = {status:502}
// Skift det til
//     const svar = null
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 03-onsdag.js igen.

{
  const svar = {status:502}
  console.log(svar === null ? "Intet svar" : "HTTP " + svar.status)
}

// Nu står der Intet svar.
// Her bruger vi null til at vise, at vi slet ikke har fået et svar. 502 er
// derimod en kode i et svar.

// Ugens udfordring
// Vis forskellen på et fejlsvar og tavshed. Hvilket af de to har en
// statuskode?
//
// Da Cloudflare havde nedbrud den 2. juli 2019, kunne serverne ud mod
// brugerne stadig sende fejlsvar med status 502.
// Kilde · https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/
