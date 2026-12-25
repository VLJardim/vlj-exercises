// Tech ABCs · Ugen fra 2027-01-11
// Onsdag · Case · Betyder port 443 altid en hjemmeside?
//
// Første gang? Åbn LAES-MIG.txt i den udpakkede mappe.
// Åbn mappen i VS Code, og vælg Terminal > New Terminal.
// Skriv node 03-onsdag.js i terminalen, og tryk på Enter.
// Du skal se 443 HTTPS / 443 SSH.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// const giver en værdi et navn. console.log viser svaret i terminalen.
// Find det her i koden
//     k.port + " " + k.protokol
// Skift det til
//     k.port
// Gem med Ctrl+S på Windows eller Cmd+S på Mac.
// Klik i terminalen, og kør node 03-onsdag.js igen.

{
  const kort = [{port:443, protokol:"HTTPS"}, {port:443, protokol:"SSH"}]
  console.log(kort.map(k => k.port + " " + k.protokol).join(" / "))
}

// Nu står der 443 / 443.
// Nu ser du to ens numre. Du kan ikke afgøre ud fra nummeret alene, om
// forbindelsen bruger SSH eller HTTPS.

// Ugens udfordring
// Skjul feltet protokol i udskriften. Hvad kan du stadig afgøre?
//
// GitHub viser, hvordan SSH på ssh.github.com kan bruge port 443, som du
// også møder ved HTTPS.
// Kilde · https://docs.github.com/en/authentication/troubleshooting-ssh/using-ssh-over-the-https-port
