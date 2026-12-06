/* =====================================================================
   INNHOLD: Muntlig prøve i tysk (uke 50). Samtale mellom to elever.
   Temaer: Das Wetter (kap. 1–2), Mein Zimmer und mein Zuhause (kap. 3), Die Schule.

   kilde:'bok'      = ord og setninger fra Tysk 9 (Cappelen Damm), se kilder/tysk/uke42 og uke46
   kilde:'grunnord' = IKKE fra boka (ingen boksider om skolen ennå). Byttes ut når bildene kommer.

   Retting av muntlige svar: «krav» er en liste med grupper. Hver gruppe må ha minst ett treff
   i det han sier. Store/små bokstaver, ä/ö/ü/ß og tegnsetting teller ikke (det høres ikke).
   ===================================================================== */

// Gjenbrukte ordlister (fra boka der ikke annet står)
const VAERORD = ['sonnig','sonne','scheint','regnet','regnen','regen','regnerisch','schneit','schneien','schnee','bewolkt','windig','wind','neblig','nebel','warm','heiss','kalt','kuhl','schon','schones','schlecht','schlechtes','blau','blitzt','donnert','gewitter','wolken','grad','gut','super','toll'];
const MOBEL = ['bett','doppelbett','schreibtisch','tisch','stuhl','lampe','fenster','tur','bucherregal','regal','kleiderschrank','schrank','nachttisch','sofa','fernseher','laptop','poster','fussballposter','klamotten','teppich'];
const POSISJON = ['links','rechts','neben','uber','unter','vor','hinter','dahinter','darauf','in der mitte','auf dem boden','an der wand','an den wanden','auf dem tisch','am ende','gegenuber'];
// grunnord: skolefag (ikke fra boka)
const FAG = ['mathe','mathematik','deutsch','englisch','norwegisch','sport','musik','kunst','naturwissenschaften','naturkunde','geschichte','erdkunde','religion','spanisch','franzosisch','gesellschaftskunde','kunst und handwerk','essen und gesundheit','hauswirtschaft'];
const ADJ = ['interessant','leicht','einfach','schwer','langweilig','toll','super','cool','lustig','gut','nett','spannend','wichtig','kreativ','spass','spa'];

window.MUNTLIG = {
  tittel: 'Tysk: muntlig prøve',
  lagringsnokkel: 'tysk_muntlig50_v1',

  temaer: [
    {id:'vaer',  e:'🌦️', navn:'Das Wetter',      desc:'Været i dag, i morgen og i ferien'},
    {id:'hus',   e:'🏠', navn:'Haus und Zimmer', desc:'Hvor du bor, og hvordan rommet ditt er'},
    {id:'skole', e:'🏫', navn:'Die Schule',      desc:'Skoledagen, fag og hvorfor du liker dem'},
    {id:'klokke',e:'🕗', navn:'Wie spät ist es?', desc:'Si hva klokka er'},
  ],

  /* ------------------------------------------------------------------
     SVAR: partneren spør, han svarer.
     de: spørsmålet (leses opp) · no: norsk · krav: se over · hint: norsk forklaring per krav
     eks: eksempelsvar (fra boka der det finnes) · fanger: ord som huskes til oppfølging
     ------------------------------------------------------------------ */
  svar: [
    // ---- Været (s. 21–23, 16) ----
    {id:'a-v1', tema:'vaer', kilde:'bok', de:'Wie ist das Wetter heute?', no:'Hvordan er været i dag?',
      krav:[{alt:['es ist','es regnet','es schneit','die sonne scheint','das wetter ist','heute ist es','heute regnet es','heute schneit es','heute scheint die sonne','der himmel ist','es blitzt'], hint:'Begynn med «Es ist …», «Es regnet» eller «Die Sonne scheint».'},
            {alt:VAERORD, hint:'Ta med et værord: sonnig, bewölkt, kalt, windig …'}],
      eks:['Es ist sonnig.','Es regnet.','Heute ist es bewölkt und kalt.']},
    {id:'a-v2', tema:'vaer', kilde:'bok', de:'Wie wird das Wetter morgen?', no:'Hvordan blir været i morgen?',
      krav:[{alt:['es wird','das wetter wird','morgen wird','wird es'], hint:'Om været som kommer, bruker du werden: «Es wird …» (s. 23).'},
            {alt:VAERORD, hint:'Ta med et værord: sonnig, kalt, regnen, schneien …'}],
      eks:['Es wird sonnig.','Morgen wird es regnen.','Das Wetter wird schön.']},
    {id:'a-v3', tema:'vaer', kilde:'bok', de:'Wo warst du in den Sommerferien?', no:'Hvor var du i sommerferien?',
      krav:[{alt:['ich war','war ich','wir waren','waren wir'], hint:'Bruk «Ich war …» (preteritum av sein).'},
            {alt:['in','am','im','bei','zu hause','auf'], hint:'Si hvor: in Spanien, am Meer, im Gebirge, bei Oma und Opa …'}],
      eks:['Ich war am Meer.','In den Sommerferien war ich bei Oma und Opa.','Ich war im Gebirge.']},
    {id:'a-v4', tema:'vaer', kilde:'bok', de:'Wie war das Wetter?', no:'Hvordan var været (i ferien)?',
      krav:[{alt:['das wetter war','es war','war es','hatte ich','ich hatte','hatten wir','wir hatten','war das wetter'], hint:'Om fortiden: «Das Wetter war …», «Es war …» eller «Ich hatte … Wetter».'},
            {alt:VAERORD, hint:'Ta med et værord: schön, sonnig, warm, schlecht …'}],
      eks:['Das Wetter war schön.','Es war sonnig und warm.','Ich hatte meistens schönes Wetter.']},
    {id:'a-v5', tema:'vaer', kilde:'bok', de:'Wie findest du das Wetter heute?', no:'Hva synes du om været i dag?',
      krav:[{alt:['ich finde','das wetter ist','es ist','finde ich','das wetter ist nicht'], hint:'Svar med «Ich finde das Wetter …» eller «Das Wetter ist …».'},
            {alt:['schon','schlecht','gut','toll','super','nicht schon','kalt','warm'], hint:'Si hva du synes: schön, schlecht, toll …'}],
      eks:['Das Wetter ist schön.','Das Wetter ist nicht schön.','Ich finde das Wetter schlecht.']},

    // ---- Haus und Zimmer (s. 48–65) ----
    {id:'a-h1', tema:'hus', kilde:'bok', de:'Wo wohnst du?', no:'Hvor bor du?',
      krav:[{alt:['ich wohne','wir wohnen','wohne ich','wohnen wir'], hint:'Begynn med «Ich wohne …».'},
            {alt:['in','im','auf','mit'], hint:'Si hvor: in Oslo, in einem Reihenhaus, in einer Wohnung …'}],
      eks:['Ich wohne in einem Reihenhaus.','Ich wohne mit meiner Familie in einer Wohnung.','Ich wohne im Erdgeschoss.']},
    {id:'a-h2', tema:'hus', kilde:'bok', de:'Wohnst du in einem Haus oder in einer Wohnung?', no:'Bor du i et hus eller i en leilighet?',
      krav:[{alt:['ich wohne','wir wohnen','wohne ich'], hint:'Begynn med «Ich wohne …».'},
            {alt:['haus','wohnung','reihenhaus','einfamilienhaus','zweifamilienhaus','hochhaus','mehrgenerationenhaus','bauernhof'], hint:'Si hustypen: in einem Einfamilienhaus, in einer Wohnung …'}],
      eks:['Ich wohne in einem Einfamilienhaus.','Ich wohne in einer Wohnung.','Wir wohnen in einem Reihenhaus.']},
    {id:'a-h3', tema:'hus', kilde:'bok', de:'Wo ist dein Zimmer?', no:'Hvor er rommet ditt?',
      krav:[{alt:['mein zimmer ist','mein zimmer liegt','es ist','es liegt','ich wohne'], hint:'Begynn med «Mein Zimmer ist …».'},
            {alt:['erdgeschoss','stock','etage','oben','unten','keller','neben','im'], hint:'Si etasjen: im Erdgeschoss, im ersten Stock … (s. 52)'}],
      eks:['Mein Zimmer ist im Erdgeschoss.','Mein Zimmer ist im ersten Stock.']},
    {id:'a-h4', tema:'hus', kilde:'bok', de:'Was steht in deinem Zimmer?', no:'Hva står på rommet ditt?',
      krav:[{alt:['in meinem zimmer','es gibt','ich habe','da ist','da steht','steht','stehen','habe ich','gibt es','liegt','hangt'], hint:'Si for eksempel «In meinem Zimmer steht …» eller «Ich habe …».'},
            {alt:MOBEL, hint:'Si minst én ting: ein Bett, ein Schreibtisch, eine Lampe …'}],
      eks:['In meinem Zimmer steht ein Bett.','Ich habe ein Bett, einen Schreibtisch und einen Kleiderschrank.']},
    {id:'a-h5', tema:'hus', kilde:'bok', de:'Wie sieht dein Zimmer aus?', no:'Hvordan ser rommet ditt ut?',
      krav:[{alt:POSISJON.concat(['mein zimmer ist','gross','klein','schon']), hint:'Si hvor ting står (links neben der Tür, in der Mitte …) eller hvordan rommet er (groß, klein).'},
            {alt:MOBEL.concat(['zimmer']), hint:'Nevn noe i rommet: das Bett, der Schreibtisch …'}],
      eks:['Links neben der Tür steht mein Bett.','Über dem Schreibtisch ist ein kleines Bücherregal.','In der Mitte hängt eine große Lampe.']},
    {id:'a-h6', tema:'hus', kilde:'bok', de:'Wo steht dein Bett?', no:'Hvor står senga di?',
      krav:[{alt:['mein bett steht','das bett steht','es steht','steht mein bett','steht das bett','mein bett ist','das bett ist'], hint:'Begynn med «Mein Bett steht …» eller «Links neben der Tür steht mein Bett».'},
            {alt:POSISJON, hint:'Si hvor: links neben der Tür, am Fenster, in der Mitte …'}],
      eks:['Mein Bett steht links neben der Tür.','Links neben der Tür steht mein Bett.']},
    {id:'a-h7', tema:'hus', kilde:'bok', de:'Wie viele Zimmer habt ihr?', no:'Hvor mange rom har dere?',
      krav:[{alt:['wir haben','haben wir','es gibt','unser haus hat','unsere wohnung hat','ich habe'], hint:'Begynn med «Wir haben …».'},
            {alt:['zimmer','1','2','3','4','5','6','7','8','9','10'], hint:'Si et tall og «Zimmer»: Wir haben fünf Zimmer.'}],
      eks:['Wir haben fünf Zimmer.','Wir haben vier Zimmer, eine Küche und ein Bad.']},

    // ---- Die Schule (GRUNNORD, ikke fra boka) ----
    {id:'a-s1', tema:'skole', kilde:'grunnord', de:'Was ist dein Lieblingsfach?', no:'Hva er yndlingsfaget ditt?',
      krav:[{alt:['mein lieblingsfach ist','lieblingsfach ist','mein lieblingsfach','ich mag','ich finde'], hint:'Begynn med «Mein Lieblingsfach ist …».'},
            {alt:FAG, hint:'Si et fag: Mathe, Sport, Englisch, Musik …'}],
      eks:['Mein Lieblingsfach ist Sport.','Mein Lieblingsfach ist Mathe.'], fanger:'fag', neste:'a-s2'},
    {id:'a-s2', tema:'skole', kilde:'grunnord', de:'Warum magst du {fag}?', no:'Hvorfor liker du {fagNo}?',
      krav:[{alt:['weil','denn'], hint:'Forklar med «weil …» (fordi). Husk: etter weil kommer verbet sist.'},
            {alt:ADJ.concat(['macht','mag','lerne','spiele','lehrer','lehrerin']), hint:'Si hvorfor: weil es Spaß macht, weil es interessant ist …'}],
      eks:['Ich mag {fag}, weil es Spaß macht.','Weil es interessant ist.','Ich mag {fag}, weil der Lehrer nett ist.'], weil:true},
    {id:'a-s3', tema:'skole', kilde:'grunnord', de:'Welches Fach magst du nicht?', no:'Hvilket fag liker du ikke?',
      krav:[{alt:['ich mag','mag ich','ich finde','finde ich'], hint:'Svar med «Ich mag … nicht».'},
            {alt:FAG, hint:'Si et fag: Mathe, Deutsch, Musik …'},
            {alt:['nicht','langweilig','schwer'], hint:'Husk «nicht»: Ich mag Mathe nicht.'}],
      eks:['Ich mag Musik nicht.','Ich mag Mathe nicht, weil es schwer ist.']},
    {id:'a-s4', tema:'skole', kilde:'grunnord', de:'Wann beginnt die Schule?', no:'Når begynner skolen?',
      krav:[{alt:['die schule beginnt','sie beginnt','beginnt die schule','die schule fangt','fangt die schule','die schule startet','beginnt','fangt'], hint:'Begynn med «Die Schule beginnt …».'},
            {alt:['um'], hint:'Klokkeslett: «um acht Uhr» (um = klokka).'},
            {alt:['uhr','halb','viertel','1','2','3','4','5','6','7','8','9','10','11','12'], hint:'Si klokkeslettet: um acht Uhr, um halb neun …'}],
      eks:['Die Schule beginnt um acht Uhr.','Die Schule beginnt um halb neun.']},
    {id:'a-s5', tema:'skole', kilde:'grunnord', de:'Wann ist die Schule aus?', no:'Når er skolen ferdig?',
      krav:[{alt:['die schule ist','ist die schule','sie ist','die schule endet','schule ist aus','ich habe'], hint:'Begynn med «Die Schule ist um … aus».'},
            {alt:['um'], hint:'Klokkeslett: «um zwei Uhr».'},
            {alt:['uhr','halb','viertel','1','2','3','4','5','6','7','8','9','10','11','12'], hint:'Si klokkeslettet.'}],
      eks:['Die Schule ist um drei Uhr aus.','Die Schule ist um halb drei aus.']},
    {id:'a-s6', tema:'skole', kilde:'grunnord', de:'Welche Fächer hast du heute?', no:'Hvilke fag har du i dag?',
      krav:[{alt:['ich habe','habe ich','hab ich','ich hab','wir haben','haben wir'], hint:'Begynn med «Heute habe ich …». Etter «Heute» kommer verbet: habe ich.'},
            {alt:FAG, hint:'Si minst ett fag.'}],
      eks:['Heute habe ich Mathe, Englisch und Sport.','Ich habe Deutsch und Musik.']},
    {id:'a-s7', tema:'skole', kilde:'grunnord', de:'Wie findest du Mathe?', no:'Hva synes du om matte?',
      krav:[{alt:['ich finde','finde ich','mathe ist','es ist','ist'], hint:'Begynn med «Ich finde Mathe …».'},
            {alt:ADJ, hint:'Si hva du synes: interessant, leicht, schwer, langweilig …'}],
      eks:['Ich finde Mathe interessant.','Ich finde Mathe schwer.','Mathe ist langweilig.']},
    {id:'a-s8', tema:'skole', kilde:'grunnord', de:'Wie kommst du zur Schule?', no:'Hvordan kommer du deg til skolen?',
      krav:[{alt:['ich komme','ich fahre','ich gehe','komme ich','fahre ich','gehe ich'], hint:'Begynn med «Ich komme / fahre / gehe …».'},
            {alt:['zu fuss','mit dem bus','mit dem fahrrad','mit dem rad','mit dem auto','mit der bahn','mit dem zug','bus','fahrrad','auto','fuss'], hint:'Si hvordan: zu Fuß, mit dem Bus, mit dem Fahrrad …'}],
      eks:['Ich gehe zu Fuß.','Ich fahre mit dem Bus.','Ich komme mit dem Fahrrad.']},
    {id:'a-s9', tema:'skole', kilde:'grunnord', de:'Wie viele Stunden hast du heute?', no:'Hvor mange timer har du i dag?',
      krav:[{alt:['ich habe','habe ich','hab ich','ich hab','wir haben'], hint:'Begynn med «Ich habe …».'},
            {alt:['stunden','stunde','1','2','3','4','5','6','7','8'], hint:'Si et tall og «Stunden».'}],
      eks:['Ich habe heute sechs Stunden.','Heute habe ich fünf Stunden.']},
    {id:'a-s10', tema:'skole', kilde:'grunnord', de:'Was machst du in der Pause?', no:'Hva gjør du i friminuttet?',
      krav:[{alt:['in der pause','ich','wir'], hint:'Begynn med «In der Pause …» (husk: verbet kommer så, f.eks. «In der Pause spiele ich …»).'},
            {alt:['spiele','esse','rede','spreche','gehe','sitze','lese','trinke','spielen','essen','reden','sprechen','chille','bin','sind','treffe','mache'], hint:'Si hva du gjør: spiele Fußball, esse, rede mit Freunden …'}],
      eks:['In der Pause spiele ich Fußball.','In der Pause esse ich und rede mit meinen Freunden.']},
    {id:'a-k1', tema:'klokke', kilde:'grunnord', de:'Wie spät ist es?', no:'Hva er klokka?', klokke:true},
  ],

  /* ------------------------------------------------------------------
     SPØR: han skal stille et spørsmål til partneren.
     no: oppdraget på norsk · krav · fasit: et riktig spørsmål · partner: det partneren svarer
     ------------------------------------------------------------------ */
  spor: [
    {id:'q-v1', tema:'vaer', kilde:'bok', no:'Spør hvordan været er i dag.', fasit:'Wie ist das Wetter heute?',
      krav:[{alt:['wie'], hint:'Begynn med spørreordet «Wie …».'},{alt:['wetter'], hint:'Husk «das Wetter».'}],
      partner:'Heute ist es bewölkt und kalt.', partnerNo:'I dag er det overskyet og kaldt.'},
    {id:'q-v2', tema:'vaer', kilde:'bok', no:'Spør hvordan været blir i morgen.', fasit:'Wie wird das Wetter morgen?',
      krav:[{alt:['wie'], hint:'Begynn med «Wie …».'},{alt:['wird'], hint:'Om fremtiden: «wird» (Wie wird das Wetter …).'},{alt:['wetter'], hint:'Husk «das Wetter».'},{alt:['morgen'], hint:'Husk «morgen» (i morgen).'}],
      partner:'Morgen wird es schneien.', partnerNo:'I morgen kommer det til å snø.'},
    {id:'q-v3', tema:'vaer', kilde:'bok', no:'Spør hvor partneren var i sommerferien.', fasit:'Wo warst du in den Sommerferien?',
      krav:[{alt:['wo'], hint:'Begynn med «Wo …» (hvor).'},{alt:['warst du'], hint:'du-formen av sein i preteritum er «warst»: Wo warst du …'}],
      partner:'Ich war in Spanien am Meer.', partnerNo:'Jeg var i Spania ved havet.'},
    {id:'q-v4', tema:'vaer', kilde:'bok', no:'Spør hvordan været var (i ferien).', fasit:'Wie war das Wetter?',
      krav:[{alt:['wie'], hint:'Begynn med «Wie …».'},{alt:['war'], hint:'Om fortiden: «war».'},{alt:['wetter'], hint:'Husk «das Wetter».'}],
      partner:'Das Wetter war super. Es war jeden Tag sonnig und heiß.', partnerNo:'Været var supert. Det var sol og veldig varmt hver dag.'},
    {id:'q-h1', tema:'hus', kilde:'bok', no:'Spør hvor partneren bor.', fasit:'Wo wohnst du?',
      krav:[{alt:['wo'], hint:'Begynn med «Wo …».'},{alt:['wohnst du'], hint:'du-formen: «wohnst du».'}],
      partner:'Ich wohne in einem Reihenhaus.', partnerNo:'Jeg bor i et rekkehus.'},
    {id:'q-h2', tema:'hus', kilde:'bok', no:'Spør om partneren bor i et hus eller i en leilighet.', fasit:'Wohnst du in einem Haus oder in einer Wohnung?',
      krav:[{alt:['wohnst du'], hint:'Ja/nei-spørsmål begynner med verbet: «Wohnst du …».'},{alt:['haus','wohnung'], hint:'Nevn «Haus» eller «Wohnung».'}],
      partner:'Ich wohne in einer Wohnung im achten Stock.', partnerNo:'Jeg bor i en leilighet i 8. Stock (9. etasje).'},
    {id:'q-h3', tema:'hus', kilde:'bok', no:'Spør hvordan rommet til partneren ser ut.', fasit:'Wie sieht dein Zimmer aus?',
      krav:[{alt:['wie','was'], hint:'Begynn med «Wie …».'},{alt:['dein zimmer','deinem zimmer','deinzimmer'], hint:'«dein Zimmer» = rommet ditt.'}],
      partner:'Links neben der Tür steht mein Bett. In der Mitte hängt eine große Lampe.', partnerNo:'Til venstre for døra står senga mi. I midten henger en stor lampe.'},
    {id:'q-h4', tema:'hus', kilde:'bok', no:'Spør hva som står på rommet til partneren.', fasit:'Was steht in deinem Zimmer?',
      krav:[{alt:['was'], hint:'Begynn med «Was …».'},{alt:['deinem zimmer','dein zimmer'], hint:'«in deinem Zimmer» = på rommet ditt.'}],
      partner:'In meinem Zimmer stehen ein Bett, ein Schreibtisch und ein Kleiderschrank.', partnerNo:'På rommet mitt står det en seng, et skrivebord og et klesskap.'},
    {id:'q-h5', tema:'hus', kilde:'bok', no:'Spør hvor rommet til partneren er (hvilken etasje).', fasit:'Wo ist dein Zimmer?',
      krav:[{alt:['wo'], hint:'Begynn med «Wo …».'},{alt:['dein zimmer'], hint:'«dein Zimmer».'}],
      partner:'Mein Zimmer ist im ersten Stock.', partnerNo:'Rommet mitt er i 1. Stock (2. etasje).'},
    {id:'q-s1', tema:'skole', kilde:'grunnord', no:'Spør hva yndlingsfaget til partneren er.', fasit:'Was ist dein Lieblingsfach?',
      krav:[{alt:['was','welches'], hint:'Begynn med «Was …».'},{alt:['lieblingsfach'], hint:'yndlingsfag = «das Lieblingsfach».'}],
      partner:'Mein Lieblingsfach ist Englisch.', partnerNo:'Yndlingsfaget mitt er engelsk.'},
    {id:'q-s2', tema:'skole', kilde:'grunnord', no:'Spør hvorfor partneren liker engelsk.', fasit:'Warum magst du Englisch?',
      krav:[{alt:['warum','wieso'], hint:'hvorfor = «Warum».'},{alt:['magst du','findest du','liebst du'], hint:'du-formen av mögen: «magst du».'}],
      partner:'Ich mag Englisch, weil es Spaß macht.', partnerNo:'Jeg liker engelsk fordi det er gøy.'},
    {id:'q-s3', tema:'skole', kilde:'grunnord', no:'Spør når skolen begynner.', fasit:'Wann beginnt die Schule?',
      krav:[{alt:['wann','um wie viel uhr','um wieviel uhr'], hint:'når = «Wann».'},{alt:['beginnt','fangt','startet'], hint:'begynner = «beginnt».'},{alt:['schule'], hint:'Husk «die Schule».'}],
      partner:'Die Schule beginnt um acht Uhr.', partnerNo:'Skolen begynner klokka åtte.'},
    {id:'q-s4', tema:'skole', kilde:'grunnord', no:'Spør hvilke fag partneren har i dag.', fasit:'Welche Fächer hast du heute?',
      krav:[{alt:['welche facher','was hast du','welche fach'], hint:'hvilke fag = «Welche Fächer».'},{alt:['hast du'], hint:'du-formen: «hast du».'}],
      partner:'Heute habe ich Mathe, Deutsch und Sport.', partnerNo:'I dag har jeg matte, tysk og gym.'},
    {id:'q-s5', tema:'skole', kilde:'grunnord', no:'Spør om partneren liker matte.', fasit:'Magst du Mathe?',
      krav:[{alt:['magst du','findest du'], hint:'Ja/nei-spørsmål begynner med verbet: «Magst du …».'},{alt:['mathe','mathematik'], hint:'matte = «Mathe».'}],
      partner:'Nein, ich mag Mathe nicht. Ich finde Mathe schwer.', partnerNo:'Nei, jeg liker ikke matte. Jeg synes matte er vanskelig.'},
    {id:'q-s6', tema:'skole', kilde:'grunnord', no:'Spør hvordan partneren kommer seg til skolen.', fasit:'Wie kommst du zur Schule?',
      krav:[{alt:['wie'], hint:'Begynn med «Wie …».'},{alt:['kommst du','fahrst du','gehst du'], hint:'du-formen: «kommst du».'},{alt:['schule'], hint:'til skolen = «zur Schule».'}],
      partner:'Ich fahre mit dem Bus.', partnerNo:'Jeg tar bussen.'},
    {id:'q-k1', tema:'klokke', kilde:'grunnord', no:'Spør hva klokka er.', fasit:'Wie spät ist es?',
      krav:[{alt:['wie spat ist es','wie viel uhr ist es','wieviel uhr ist es','wie spat','wie viel uhr','wieviel uhr'], hint:'«Wie spät ist es?» eller «Wie viel Uhr ist es?»'}],
      partner:'Es ist halb zehn.', partnerNo:'Klokka er halv ti (9.30).'},
  ],

  /* ------------------------------------------------------------------
     BILDER: han ser et bilde og beskriver det. (Bildene er tegnet med emoji, ikke fra boka.)
     scene: hva som tegnes · de: spørsmålet · krav · eks
     ------------------------------------------------------------------ */
  bilder: [
    // Været s. 22 (i dag) og s. 23 oppg. 6 (i morgen, werden)
    {id:'b-v1', tema:'vaer', kilde:'bok', scene:{vaer:'☀️', tekst:'Heute'}, de:'Wie ist das Wetter heute?', no:'Hvordan er været i dag?',
      krav:[{alt:['sonnig','die sonne scheint','sonne'], hint:'☀️ = «Es ist sonnig» eller «Die Sonne scheint».'}], eks:['Es ist sonnig.','Die Sonne scheint.']},
    {id:'b-v2', tema:'vaer', kilde:'bok', scene:{vaer:'🌧️', tekst:'Heute'}, de:'Wie ist das Wetter heute?', no:'Hvordan er været i dag?',
      krav:[{alt:['es regnet','regnet','regnerisch'], hint:'🌧️ = «Es regnet».'}], eks:['Es regnet.']},
    {id:'b-v3', tema:'vaer', kilde:'bok', scene:{vaer:'❄️', tekst:'Heute'}, de:'Wie ist das Wetter heute?', no:'Hvordan er været i dag?',
      krav:[{alt:['es schneit','schneit'], hint:'❄️ = «Es schneit».'}], eks:['Es schneit.']},
    {id:'b-v4', tema:'vaer', kilde:'bok', scene:{vaer:'☁️', tekst:'Heute'}, de:'Wie ist das Wetter heute?', no:'Hvordan er været i dag?',
      krav:[{alt:['bewolkt'], hint:'☁️ = «Es ist bewölkt».'}], eks:['Es ist bewölkt.']},
    {id:'b-v5', tema:'vaer', kilde:'bok', scene:{vaer:'💨', tekst:'Heute'}, de:'Wie ist das Wetter heute?', no:'Hvordan er været i dag?',
      krav:[{alt:['windig'], hint:'💨 = «Es ist windig».'}], eks:['Es ist windig.']},
    {id:'b-v6', tema:'vaer', kilde:'bok', scene:{vaer:'🌫️', tekst:'Heute'}, de:'Wie ist das Wetter heute?', no:'Hvordan er været i dag?',
      krav:[{alt:['neblig'], hint:'🌫️ = «Es ist neblig».'}], eks:['Es ist neblig.']},
    {id:'b-v7', tema:'vaer', kilde:'bok', scene:{vaer:'⛈️', tekst:'Heute'}, de:'Wie ist das Wetter heute?', no:'Hvordan er været i dag?',
      krav:[{alt:['blitzt','donnert','gewitter'], hint:'⛈️ = «Es blitzt und es donnert».'}], eks:['Es blitzt und es donnert.']},
    {id:'b-v8', tema:'vaer', kilde:'bok', scene:{vaer:'🥵', tekst:'Heute · 32°'}, de:'Wie ist das Wetter heute?', no:'Hvordan er været i dag?',
      krav:[{alt:['heiss'], hint:'🥵 = «Es ist heiß».'}], eks:['Es ist heiß.']},
    {id:'b-v9', tema:'vaer', kilde:'bok', scene:{vaer:'🥶', tekst:'Heute · −10°'}, de:'Wie ist das Wetter heute?', no:'Hvordan er været i dag?',
      krav:[{alt:['kalt'], hint:'🥶 = «Es ist kalt».'}], eks:['Es ist kalt.']},
    {id:'b-v10', tema:'vaer', kilde:'bok', scene:{vaer:'🌧️', tekst:'Morgen'}, de:'Wie wird das Wetter morgen?', no:'Hvordan blir været i morgen?',
      krav:[{alt:['es wird regnen','wird es regnen','wird regnen'], hint:'I morgen = werden: «Es wird regnen» (regnen sist).'}], eks:['Es wird regnen.','Morgen wird es regnen.']},
    {id:'b-v11', tema:'vaer', kilde:'bok', scene:{vaer:'❄️', tekst:'Morgen'}, de:'Wie wird das Wetter morgen?', no:'Hvordan blir været i morgen?',
      krav:[{alt:['es wird schneien','wird es schneien','wird schneien'], hint:'«Es wird schneien» (schneien sist).'}], eks:['Es wird schneien.']},
    {id:'b-v12', tema:'vaer', kilde:'bok', scene:{vaer:'☀️', tekst:'Morgen'}, de:'Wie wird das Wetter morgen?', no:'Hvordan blir været i morgen?',
      krav:[{alt:['es wird sonnig','wird es sonnig','wird sonnig','wird schon','es wird warm','wird es warm'], hint:'«Es wird sonnig».'}], eks:['Es wird sonnig.','Morgen wird es sonnig.']},
    {id:'b-v13', tema:'vaer', kilde:'bok', scene:{vaer:'☁️', tekst:'Morgen'}, de:'Wie wird das Wetter morgen?', no:'Hvordan blir været i morgen?',
      krav:[{alt:['es wird bewolkt','wird es bewolkt','wird bewolkt'], hint:'«Es wird bewölkt».'}], eks:['Es wird bewölkt.']},
    {id:'b-v14', tema:'vaer', kilde:'bok', scene:{vaer:'💨', tekst:'Morgen'}, de:'Wie wird das Wetter morgen?', no:'Hvordan blir været i morgen?',
      krav:[{alt:['es wird windig','wird es windig','wird windig'], hint:'«Es wird windig».'}], eks:['Es wird windig.']},

    // Rommet: plasseringer fra tekstene s. 55–57
    {id:'b-h1', tema:'hus', kilde:'bok', scene:{rad:[['🛏️','das Bett'],['🚪','die Tür']]}, de:'Wo steht das Bett?', no:'Hvor står senga?',
      krav:[{alt:['links neben der tur','links von der tur','links neben die tur'], hint:'Senga er til venstre for døra: «links neben der Tür».'},{alt:['steht','ist'], hint:'Ta med verbet: «Das Bett steht …».'}],
      eks:['Das Bett steht links neben der Tür.','Links neben der Tür steht das Bett.']},
    {id:'b-h2', tema:'hus', kilde:'bok', scene:{rad:[['🚪','die Tür'],['🗄️','der Kleiderschrank']]}, de:'Wo steht der Kleiderschrank?', no:'Hvor står klesskapet?',
      krav:[{alt:['rechts neben der tur','rechts von der tur','rechts neben die tur'], hint:'Klesskapet er til høyre for døra: «rechts neben der Tür».'},{alt:['steht','ist'], hint:'Ta med verbet: «Der Kleiderschrank steht …».'}],
      eks:['Der Kleiderschrank steht rechts neben der Tür.','Rechts neben der Tür steht der Kleiderschrank.']},
    {id:'b-h3', tema:'hus', kilde:'bok', scene:{stabel:[['📚','das Bücherregal'],['🖥️','der Schreibtisch']]}, de:'Wo ist das Bücherregal?', no:'Hvor er bokhylla?',
      krav:[{alt:['uber dem schreibtisch','uber den schreibtisch'], hint:'Bokhylla henger over skrivebordet: «über dem Schreibtisch».'}],
      eks:['Das Bücherregal ist über dem Schreibtisch.','Über dem Schreibtisch ist ein Bücherregal.']},
    {id:'b-h4', tema:'hus', kilde:'bok', scene:{stabel:[['💻','der Laptop'],['🖥️','der Schreibtisch']]}, de:'Wo steht der Laptop?', no:'Hvor står laptopen?',
      krav:[{alt:['auf dem schreibtisch','darauf','auf den schreibtisch'], hint:'Laptopen står på skrivebordet: «auf dem Schreibtisch».'}],
      eks:['Der Laptop steht auf dem Schreibtisch.','Auf dem Schreibtisch steht der Laptop.']},
    {id:'b-h5', tema:'hus', kilde:'bok', scene:{gulv:[['👕','die Klamotten'],['👖','']]}, de:'Wo liegen die Klamotten?', no:'Hvor ligger klærne?',
      krav:[{alt:['auf dem boden','auf den boden'], hint:'Klærne ligger på gulvet: «auf dem Boden».'},{alt:['liegen','liegt'], hint:'Klær ligger: «liegen».'}],
      eks:['Die Klamotten liegen auf dem Boden.','Seine Klamotten liegen auf dem Boden.']},
    {id:'b-h6', tema:'hus', kilde:'bok', scene:{midt:['💡','die Lampe']}, de:'Wo hängt die Lampe?', no:'Hvor henger lampa?',
      krav:[{alt:['in der mitte'], hint:'Lampa henger i midten: «in der Mitte».'}],
      eks:['Die Lampe hängt in der Mitte.','In der Mitte hängt eine große Lampe.']},
    {id:'b-h7', tema:'hus', kilde:'bok', scene:{rad:[['🛋️','das Sofa'],['📺','der Fernseher']]}, de:'Wo steht das Sofa?', no:'Hvor står sofaen?',
      krav:[{alt:['vor dem fernseher','vor den fernseher'], hint:'Sofaen står foran TV-en: «vor dem Fernseher».'}],
      eks:['Das Sofa steht vor dem Fernseher.','Vor dem Fernseher steht ein Sofa.']},
    {id:'b-h8', tema:'hus', kilde:'bok', scene:{rom:['🛏️','🪟','🖥️','💡','📚','🚪']}, de:'Was siehst du in dem Zimmer?', no:'Hva ser du i rommet?',
      krav:[{alt:['ich sehe','es gibt','da ist','da sind','im zimmer','in dem zimmer','das ist','da steht','steht','hangt'], hint:'Begynn med «Ich sehe …» eller «Im Zimmer gibt es …».'},
            {alt:MOBEL, hint:'Nevn noe: ein Bett, ein Fenster, eine Lampe, einen Schreibtisch …', min:2}],
      eks:['Ich sehe ein Bett, ein Fenster und eine Lampe.','Im Zimmer gibt es ein Bett, einen Schreibtisch und ein Bücherregal.']},

    // Skolen (grunnord): timeplan
    {id:'b-s1', tema:'skole', kilde:'grunnord', scene:{timeplan:['Montag',['🔢 Mathe','🇬🇧 Englisch','⚽ Sport']]}, de:'Was hast du am Montag?', no:'Hva har du på mandag?',
      krav:[{alt:['habe ich','hab ich','ich habe','ich hab','haben wir','wir haben'], hint:'«Am Montag habe ich …» (verbet før ich).'},{alt:['mathe','englisch','sport'], hint:'Les fagene fra timeplanen.', min:2}],
      eks:['Am Montag habe ich Mathe, Englisch und Sport.']},
    {id:'b-s2', tema:'skole', kilde:'grunnord', scene:{timeplan:['Dienstag',['🇩🇪 Deutsch','🎵 Musik','🧪 Naturwissenschaften']]}, de:'Was hast du am Dienstag?', no:'Hva har du på tirsdag?',
      krav:[{alt:['habe ich','hab ich','ich habe','ich hab','haben wir','wir haben'], hint:'«Am Dienstag habe ich …».'},{alt:['deutsch','musik','naturwissenschaften','naturwissenschaft'], hint:'Les fagene fra timeplanen.', min:2}],
      eks:['Am Dienstag habe ich Deutsch, Musik und Naturwissenschaften.']},
    {id:'b-s3', tema:'skole', kilde:'grunnord', scene:{fag:['⚽','👍']}, de:'Magst du Sport? Warum?', no:'Liker du gym? Hvorfor?',
      krav:[{alt:['ich mag','ja','mag ich','ich finde'], hint:'Begynn med «Ja, ich mag Sport …».'},{alt:['weil','denn'], hint:'Forklar med «weil …».'}],
      eks:['Ja, ich mag Sport, weil es Spaß macht.'], weil:true},
    {id:'b-s4', tema:'skole', kilde:'grunnord', scene:{fag:['🔢','👎']}, de:'Magst du Mathe?', no:'Liker du matte?',
      krav:[{alt:['ich mag','mag ich','nein'], hint:'Begynn med «Nein, ich mag …».'},{alt:['nicht'], hint:'Husk «nicht»: Ich mag Mathe nicht.'}],
      eks:['Nein, ich mag Mathe nicht.','Nein, ich mag Mathe nicht, weil es schwer ist.']},
  ],

  // Klokkeslett: lages automatisk (hel, halv, kvart over, kvart på). Grunnord, ikke fra boka.
  klokkeslett: [
    [8,0],[9,0],[10,0],[12,0],[3,0],[7,30],[8,30],[11,30],[2,30],[6,30],[8,15],[10,15],[1,15],[4,15],[8,45],[9,45],[11,45],[3,45],
  ],
};
