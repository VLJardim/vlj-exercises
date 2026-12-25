// Teknologiens ABC · Mandag · Hvor langt rejser dit billede på Messenger?
//
// Din telefon ligger 30 cm fra min. Jeg sender dig et billede på Messenger.
// Din telefon er offline. Får du billedet, hvis jeg rykker tættere på?
// Her følger vi kun billedet fra min telefon via en server til din.
// I modellen betyder true ja og false nej.
//
// Første gang? Følg LAES-MIG.txt i den udpakkede mappe.
// I VS Code vælger du Terminal > New Terminal. Skriv
//     node 01-mandag.js
// Tryk på Enter. Du skal se
// Afstand mellem telefonerne: 30 cm
// Billedet er på serveren. Din telefon venter på net.
//
// Linjer med // er forklaringer. Ret i koden herunder.
// Gem efter hver ændring med Ctrl+S (Mac: Cmd+S).
// Klik i terminalen, tryk pil op og så Enter for at køre igen.
// Prøv én ændring ad gangen, og behold den til næste forsøg.

const afstand = 30
const sendtTilServer = true
const modtagerOnline = false

console.log("Afstand mellem telefonerne:", afstand, "cm")
if (!sendtTilServer) {
  console.log("Billedet er stadig kun på min telefon.")
} else if (!modtagerOnline) {
  console.log("Billedet er på serveren. Din telefon venter på net.")
} else {
  console.log("Din telefon har hentet billedet.")
}

// 1. Skift afstand fra 30 til 300. Kommer billedet frem nu?
// 2. Skift modtagerOnline fra false til true. Hvor er billedet nu?
// 3. Skift sendtTilServer fra true til false. Hvor langt nåede det?
//
// Facit
// 1. Du ser 300 cm. Telefonen venter stadig på net.
// 2. Din telefon henter billedet.
// 3. Billedet er stadig kun på min telefon.
//
// Afstanden ændrer tallet på skærmen. Det er de to ja/nej-værdier
// (booleans), der afgør leveringen. Med if og else vælger programmet,
// hvilken besked du får. Modellen måler ingen virkelig rute.
//
// Baggrund · https://engineering.fb.com/wp-content/uploads/2023/12/MessengerEnd-to-EndEncryptionOverview_12-6-2023.pdf#page=17
