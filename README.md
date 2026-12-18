# Gränsvärdestest med Playwright

Ett första övningsprojekt i testautomatisering med Playwright och TypeScript. Projektet automatiserar en gränsvärdesanalys av ett enkelt inkomstformulär, på samma sätt som jag tidigare har gjort manuellt i systemintegrationstest.

## Vad som testas

Formuläret är påhittat för övningen och byggs direkt i testet med `page.setContent`. Regeln är att årsinkomsten ska vara ett heltal mellan 1 och 2 000 000 kr.

| Indata | Förväntat resultat | Typ av fall |
|---|---|---|
| tomt fält | Fyll i inkomst | Negativt |
| 0 | Utanför intervallet | Gränsvärde under |
| 1 | OK | Undre gräns |
| 2000000 | OK | Övre gräns |
| 2000001 | Utanför intervallet | Gränsvärde över |
| 12.5 | Ange ett heltal | Negativt |
| abc | Ange ett heltal | Negativt |
| 450 000 | OK | Svenskt talformat |

Testfallen är datadrivna. Alla fall ligger i en lista, och samma test körs för varje rad.

## Buggen jag hittade

Fallet `450 000` skrevs med mellanslag, som många svenska användare skriver belopp. Formuläret avvisade det med "Ange ett heltal", trots att det är ett giltigt belopp och trots att formulärets eget felmeddelande skriver beloppet med mellanslag.

Testet blev rött. Jag rättade valideringen så att mellanslag tas bort innan talet tolkas, och testet blev grönt.

Jag verifierade också att testerna fångar fel vid gränsen genom att tillfälligt ändra `n > 2000000` till `n >= 2000000`. Då fallerade testet för den övre gränsen, som förväntat.

## Köra testerna

```
npm install
npx playwright install
npx playwright test gransvarden --project=chromium
```

Rapporten öppnas med `npx playwright show-report`.

## Nästa steg

Projektet växer under min Playwright-kurs våren 2027.
