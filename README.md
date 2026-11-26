# Búðarkassinn

Íslenskur æfingabúðarkassi fyrir verklega stærðfræði og búðarleik. Virkar í vafra á tölvu, Chromebook og spjaldtölvu. Enginn innskráningarskjár, þjónn, greiðslukerfi eða gagnasafn er í forritinu.

Opnaðu forritið á https://budarkassinn-ingi.xalzir.chatgpt.site. Allir með tengilinn geta notað kassann án ChatGPT-aðgangs eða annarrar innskráningar. GitHub-geymslan geymir frumkóðann; sjá leiðbeiningar um GitHub Pages hér að neðan fyrir sjálfstæða birtingu.

## Notkun

- Notaðu vöruflokka, leit eða **Fyrri / Næsta** til að finna vörur. Leit leitar í öllum vörum í völdum flokki og styður bæði heiti og vörunúmer.
- Veldu mynd af vöru til að skrá hana. Endurtekin snerting bætir við fjöldann.
- Veldu línu á kvittuninni til að breyta fjölda eða eyða henni.
- Talnaborðið skráir eigið verð. Notaðu × til að stilla fjölda fyrir næstu vöru.
- Veldu **Reiðufé**, skráðu móttekna upphæð eða smelltu á peningatakkana. Kassinn reiknar afgang og getur sýnt skiptingu hans í seðla og mynt.
- Veldu **Kort** og leggðu æfingakortið að posanum til að líkja eftir snertilausri greiðslu.
- Eftir greiðslu birtist prentanleg kvittun. Síðasta kvittun er varðveitt á tækinu.
- **Lág verð**: 10, 20, 50 og 100 kr. **Venjuleg verð**: hærri, tilbúin æfingaverð. Verðbreyting hreinsar körfuna eftir staðfestingu.
- **Fullur skjár** opnar hreinan kassaham, felur vafrastikur þegar vafrinn styður það og felur haus, verðstillingar og aukatexta. Veldu verðstillingu áður en kassahamur er opnaður.
- Í kassaham fylla vörur, kvittun og talnaborð skjáinn. Vörulistinn inniheldur 100 vörur í níu flokkum. Sýndar eru allt að 16 vörur í einu; Fyrri og Næsta skipta um vörusíðu án þess að færa kvittun eða talnaborð.
- Veldu **Loka fullum skjá** neðst eða ýttu á Esc til að fara til baka. Ef vafrinn hafnar fullskjástillingu heldur hreinn kassahamur sér og F11 getur falið vafrastikuna.
- Hægt er að slökkva á kassahljóðinu áður en kassahamur er opnaður.

Allar greiðslur eru æfingar. Ekki er beðið um raunverulegar kortaupplýsingar. Engar ytri myndir, letur, greiningar eða aðrar nettengdar þjónustur eru sóttar af forritinu.

## Hýsa á GitHub Pages

Í GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main → /(root) → Save**.

Þegar útgáfan er tilbúin verður slóðin `https://ingimar90.github.io/budarkassi/`. Slóðin verður ekki virk fyrr en Pages hefur verið virkjað og útgáfan hefur lokið sér.

## Þróun og prófanir

Forritið þarf ekkert byggingarskref og enga npm-pakka. Berðu fram möppuna með venjulegum staðbundnum vefþjóni; ES modules krefjast HTTP fremur en þess að tvísmella á HTML-skrána.

```sh
python3 -m http.server 8000
npm test
```

`pos.mjs` sér um upphæðir og viðskipti. `app.js` sér um viðmót og vafrastöðu. Allar upphæðir eru heilar krónur.
