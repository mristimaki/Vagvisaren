# Vägvisaren

En tillgänglig och integritetsskyddande vägvisare som hjälper personer med missbruk och deras anhöriga att hitta stöd. Användaren svarar på tre korta frågor (vem stödet gäller, vad det handlar om och hur hen vill ta kontakt) och får sedan förslag på kontaktvägar, med tydlig information om anonymitet, öppettider och svarstid.

Prototypen är en del av mitt examensarbete på utbildningen Frontendutvecklare (EC Utbildning, 2026).

**Live:** https://mristimaki.github.io/Vagvisaren/

## Funktioner

- Vägvisare i tre steg, med stegindikator och knapparna Tillbaka och Börja om
- Svenska, engelska och arabiska, med höger-till-vänster-layout på arabiska
- Snabbutgång till en neutral vädersida: knapp högst upp, dold länk för tangentbord och Shift tre gånger
- Inga kakor, ingen spårning och inga tredjepartstjänster. Valt språk sparas bara under besöket (sessionStorage)
- Byggd mot WCAG 2.2 nivå AA: tangentbordsnavigering, synligt fokus, fokus till rubriken vid varje vybyte och testad med NVDA

## Teknik

HTML, CSS och JavaScript utan ramverk eller externa beroenden.

| Fil | Innehåll |
| --- | --- |
| `index.html` | Sidans struktur. Steg 1 finns redan i HTML-filen så att sidan inte hoppar när den laddas |
| `css/style.css` | Stilmall med logiska egenskaper, så att samma kod fungerar åt båda hållen |
| `js/texts.js` | Alla texter på de tre språken |
| `js/data.js` | Aktörerna och deras kontaktvägar |
| `js/icons.js` | Ikoner (Font Awesome Free) |
| `js/app.js` | Logiken: steg, resultat, språkbyte och snabbutgång |

## Kör lokalt

Klona repot och öppna `index.html` i en webbläsare. Ingen installation behövs.

## Begränsningar

Det här är en prototyp. Chatten finns bara som koncept i gränssnittet och är inte kopplad till någon riktig tjänst, och länkarna i sidfoten är platshållare. Vägvisaren innehåller aktörer i Uppsala och nationella aktörer. Uppgifterna om aktörerna kontrollerades i december 2026 och kan ha ändrats sedan dess. Översättningarna har inte granskats av personer med språken som modersmål.

Prototypen är designad för mobil och testad främst i mobilvy. På större skärmar visas samma layout i en centrerad spalt.