// ==========================================
// WONDERWIJS PORTAAL (Versie 72: Clean Code & Vercel Fix)
// ==========================================

const defaultImg = "https://placehold.co/600x400/8CC63F/ffffff?text=WonderWijs+Materiaal";

// ==========================================
// 1. LOKALE DATA & VARIABELEN
// ==========================================
function safeGetLocal(key, defaultData) {
    try {
        const data = localStorage.getItem(key);
        if (data && data !== "null" && data !== "undefined") {
            const parsed = JSON.parse(data);
            return (Array.isArray(parsed) && parsed.length > 0) ? parsed : defaultData;
        }
    } catch (e) { 
        console.warn("Lokaal geheugen gereset voor:", key); 
    }
    return defaultData;
}

function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
window.escapeHtml = escapeHtml;

window.openInOutlook = function(to, subject, body) {
    const cleanTo = (to || "").trim();
    const encodedSubject = encodeURIComponent(subject || "");
    const formattedBody = (body || "").replace(/\r?\n/g, '\r\n');
    const encodedBody = encodeURIComponent(formattedBody);

    // mailto: triggert direct de geïnstalleerde Microsoft Outlook Desktop app van het besturingssysteem
    const mailtoUrl = `mailto:${cleanTo}?subject=${encodedSubject}&body=${encodedBody}`;

    const tempLink = document.createElement('a');
    tempLink.href = mailtoUrl;
    tempLink.style.display = 'none';
    document.body.appendChild(tempLink);
    tempLink.click();
    setTimeout(() => {
        if (tempLink.parentNode) {
            tempLink.parentNode.removeChild(tempLink);
        }
    }, 400);
};


window.detecteerKistNaam = function(titel, beschrijving) {
    const text = ((titel || '') + ' ' + (beschrijving || '')).toLowerCase();
    if (text.includes('bee-bot') || text.includes('beebot')) return 'Bee-Bot';
    if (text.includes('blue-bot') || text.includes('bluebot')) return 'Blue-Bot';
    if (text.includes('green screen studio') || text.includes('greenscreen studio')) return 'Green Screen Studio';
    if (text.includes('green screen') || text.includes('greenscreen')) return 'Green Screen Studio';
    if (text.includes('makey makey') || text.includes('makeymakey')) return 'Makey Makey';
    if (text.includes('micro:bit') || text.includes('microbit')) return 'Micro:bit';
    if (text.includes('ozobot')) return 'Ozobot';
    if (text.includes('classvr') || text.includes('vr bril') || text.includes('virtual reality') || text.includes('vr')) return 'VR Brillen';
    if (text.includes('spike essential') || text.includes('lego essential')) return 'LEGO Spike Essential';
    if (text.includes('spike prime') || text.includes('lego spike')) return 'LEGO Spike Prime';
    if (text.includes('lego bricq') || text.includes('bricq')) return 'LEGO BricQ Motion';
    if (text.includes('podcast')) return 'Podcast Studio';
    if (text.includes('3d pen') || text.includes('3dpennen')) return '3D Pennen';
    if (text.includes('3d printer') || text.includes('3dprinter')) return '3D Printer';
    if (text.includes('piximakey') || text.includes('stop-motion') || text.includes('animatie')) return 'Piximakey';
    if (text.includes('mtiny')) return 'mTiny';
    if (text.includes('dash')) return 'Dash & Dot Robot';
    if (text.includes('cue')) return 'Cue Robot';
    if (text.includes('drone')) return 'Drones';
    if (text.includes('beaverbot')) return 'Beaverbot';
    if (text.includes('duplo')) return 'DUPLO Coding Express';
    if (text.includes('easiscope') || text.includes('easi scope') || text.includes('easi-scope') || text.includes('microscoop')) return 'Easi-Scope Microscoop';
    if (text.includes('infento pro')) return 'Infento Pro Kit';
    if (text.includes('infento')) return 'Infento Talent Kit';
    if (text.includes('intelino') || text.includes('trein')) return 'Intelino Slimme Trein';
    if (text.includes('osmo')) return 'Osmo';
    if (text.includes('kiene klanken')) return 'Kiene Klanken';
    if (text.includes('sphero indi') || text.includes('indi')) return 'Sphero Indi';
    if (text.includes('sphero mini') || text.includes('sphero')) return 'Sphero Mini';
    if (text.includes('virtual-tee') || text.includes('virtuali-tee')) return 'Virtuali-Tee';
    if (text.includes('plugo')) return 'Plugo';
    if (text.includes('photon')) return 'Photon';
    if (text.includes('ipad') || text.includes('tablet')) return 'iPad Kist';
    return 'Wonderlab Leskist';
};

window.getAfbeeldingVoorKist = function(naam) {
    const clean = (naam || '').toLowerCase();
    if (clean.includes('bee-bot') || clean.includes('beebot')) return 'img/les_beebot_schat.jpg';
    if (clean.includes('blue-bot') || clean.includes('bluebot')) return 'img/les_beebot_schat.jpg';
    if (clean.includes('dash') || clean.includes('dot') || clean.includes('dans') || clean.includes('cue')) return 'img/les_dansende_robot.jpg';
    if (clean.includes('green screen') || clean.includes('greenscreen')) return 'img/les_greenscreen_journaal.jpg';
    if (clean.includes('makey makey') || clean.includes('makeymakey')) return 'img/les_makeymakey_piano.jpg';
    if (clean.includes('micro:bit') || clean.includes('microbit')) return 'img/les_microbit_stappen.jpg';
    if (clean.includes('spike essential') || clean.includes('lego essential')) return 'img/les_legospike_kermis.jpg';
    if (clean.includes('spike prime') || clean.includes('lego spike')) return 'img/les_legospike_afval.jpg';
    if (clean.includes('lego bricq') || clean.includes('bricq')) return 'img/les_legospike_kermis.jpg';
    if (clean.includes('podcast')) return 'img/les_podcast_radio.jpg';
    if (clean.includes('3d pen') || clean.includes('3dpennen')) return 'img/les_3dpen_brug.jpg';
    if (clean.includes('3d printer') || clean.includes('3dprinter')) return 'img/les_3dpen_brug.jpg';
    if (clean.includes('piximakey') || clean.includes('stop-motion') || clean.includes('animatie')) return 'img/les_piximakey_animatie.jpg';
    if (clean.includes('ozobot')) return 'img/les_ozobot_doolhof.jpg';
    if (clean.includes('classvr') || clean.includes('vr bril') || clean.includes('vr') || clean.includes('virtual reality')) return 'img/les_classvr_expeditie.jpg';
    if (clean.includes('mtiny')) return 'img/les_beebot_schat.jpg';
    if (clean.includes('duplo')) return 'img/les_beebot_schat.jpg';
    if (clean.includes('sphero')) return 'img/les_ozobot_doolhof.jpg';
    return 'Verwonderlab.jpg';
};

window.vindKistVoorIdee = function(idee) {
    if (!idee) return { id: '', naam: 'Verwonderlab Leskist' };

    // 1. Directe kistId koppeling als die geldig is
    if (idee.kistId && typeof leskisten !== 'undefined' && leskisten.length > 0) {
        const direct = leskisten.find(k => k.id == idee.kistId);
        if (direct) return direct;
    }

    const tekst = ((idee.titel || '') + ' ' + (idee.beschrijving || '') + ' ' + (idee.kistNaam || '')).toLowerCase();

    // 2. Slimme patroonherkenning op basis van onderwerp
    if (typeof leskisten !== 'undefined' && leskisten.length > 0) {
        const patronen = [
            { sleutel: ['green screen', 'greenscreen', 'journaal', 'weerbericht', 'studio', 'film'], kistTerm: 'green screen' },
            { sleutel: ['3d pen', '3dpennen', 'filament', 'brug', 'bruggen'], kistTerm: '3d pen' },
            { sleutel: ['3d printer', '3d print', '3dprinter'], kistTerm: '3d print' },
            { sleutel: ['bee-bot', 'beebot', 'bijtje', 'schat', 'boerderij'], kistTerm: 'bee-bot' },
            { sleutel: ['blue-bot', 'bluebot'], kistTerm: 'blue-bot' },
            { sleutel: ['dash', 'dot', 'dans', 'dance', 'choreografie'], kistTerm: 'dash' },
            { sleutel: ['makey makey', 'makey', 'fruit', 'stroomkring', 'geleiding'], kistTerm: 'makey' },
            { sleutel: ['micro:bit', 'microbit', 'stappen', 'teller', 'alarm'], kistTerm: 'micro:bit' },
            { sleutel: ['spike essential', 'lego essential', 'kermis', 'reuzenrad'], kistTerm: 'spike essential' },
            { sleutel: ['spike prime', 'lego spike', 'afval', 'sorteerder', 'sorteer'], kistTerm: 'spike prime' },
            { sleutel: ['podcast', 'radio', 'interview', 'microfoon', 'luister'], kistTerm: 'podcast' },
            { sleutel: ['piximakey', 'stop-motion', 'animatie', 'klei', 'filmpje'], kistTerm: 'piximakey' },
            { sleutel: ['ozobot', 'doolhof', 'kleurcode'], kistTerm: 'ozobot' },
            { sleutel: ['classvr', 'vr bril', 'expeditie', 'virtual reality', 'vr'], kistTerm: 'vr' },
            { sleutel: ['infento pro'], kistTerm: 'infento pro' },
            { sleutel: ['infento'], kistTerm: 'infento' },
            { sleutel: ['intelino'], kistTerm: 'intelino' },
            { sleutel: ['sphero'], kistTerm: 'sphero' },
            { sleutel: ['mtiny'], kistTerm: 'mtiny' },
            { sleutel: ['cue'], kistTerm: 'cue' },
            { sleutel: ['drone'], kistTerm: 'drone' },
            { sleutel: ['duplo'], kistTerm: 'duplo' },
            { sleutel: ['microscoop', 'easiscope'], kistTerm: 'microscoop' }
        ];

        for (const p of patronen) {
            if (p.sleutel.some(s => tekst.includes(s))) {
                const kistMatch = leskisten.find(k => k.naam && k.naam.toLowerCase().includes(p.kistTerm));
                if (kistMatch) return kistMatch;
            }
        }

        // Match op basis van canonieke kistNaam als die niet per ongeluk "3d pennen" is voor een ander onderwerp
        if (idee.kistNaam && !(idee.kistNaam.toLowerCase().includes('3d') && (tekst.includes('green screen') || tekst.includes('dash') || tekst.includes('bee-bot')))) {
            const kn = idee.kistNaam.toLowerCase();
            const matchKist = leskisten.find(k => k.naam && (k.naam.toLowerCase() === kn || k.naam.toLowerCase().includes(kn) || kn.includes(k.naam.toLowerCase())));
            if (matchKist) return matchKist;
        }

        // Match op basis van de titel van het lesidee
        if (idee.titel) {
            const it = idee.titel.toLowerCase();
            const matchTitel = leskisten.find(k => k.naam && (it.includes(k.naam.toLowerCase()) || k.naam.toLowerCase().includes(it.split(':')[0])));
            if (matchTitel) return matchTitel;
        }
    }

    // Veilige fallback: detecteer de echte naam. NOOIT blind leskisten[0] pakken!
    const veiligeNaam = window.detecteerKistNaam(idee.titel, idee.beschrijving);
    return { id: '', naam: veiligeNaam };
};

window.getTemplateLesbriefVoorKist = function(kistNaam, idee) {
    const tekst = ((kistNaam || '') + ' ' + (idee ? ((idee.titel || '') + ' ' + (idee.beschrijving || '')) : '')).toLowerCase();

    // 1. GREEN SCREEN STUDIO
    if (tekst.includes('green screen') || tekst.includes('greenscreen') || tekst.includes('journaal') || tekst.includes('weerbericht')) {
        return {
            tijd: "75 minuten",
            tijdsopbouw: { voorbereiding: "10 min", inleiding: "15 min", kern: "35 min", afsluiting: "15 min" },
            organisatie: "Studioteams van 4: Presentator, Cameraman, Regisseur/Script, Geluid/Props",
            dgDoelen: {
                domein: "Domein 2: Ontwerpen & Maken — Kerndoel 23a Creëren met technologie",
                kerndoelenWonderwijs: [
                    "Kerndoel 2: Ontwerpen en maken (23a) 'Combineert verschillende tools en technieken' (camera, microfoon, chroma-key en digitale achtergronden).",
                    "Kerndoel 1: Praktische vaardigheden (22b) 'Digitale media en info': Begrijpen hoe media worden geproduceerd, hoe framing werkt en dat beeldmateriaal digitaal gemanipuleerd kan worden.",
                    "Kerndoel 3: De gedigitaliseerde wereld (24b) 'Jezelf en de ander': Respectvol samenwerken in een mediateam en presentatievaardigheden ontwikkelen."
                ],
                leerlingDoelen: "De leerling kan: 1. Uitleggen hoe een groen scherm (chroma-keying) werkt. 2. Een beknopt videoscript schrijven en presenteren voor de camera. 3. Verschillende digitale tools (camera, microfoon, achtergronden) combineren tot één video-uitzending."
            },
            kistMateriaal: "Groot groen chroma-key scherm met uitschuifbaar statief, iPad-statief met stevige klem, externe richtmicrofoon met verlengkabel, 2 LED studiolampen met diffusers",
            klasMateriaal: "iPads of tablets met app (bijv. Green Screen by Do Ink of iMovie), verkleedkleren of decor-attributen, digibord voor vertoning",
            voorbereiding: "Span het groene doek kreukvrij op tegen een egale muur en zorg voor gelijkmatige verlichting zonder harde slagschaduwen.",
            inleiding: "Toon een fragment van het echte Jeugdjournaal en direct daarna 'behind the scenes' beelden met het groene doek. Leg het principe van chroma-keying uit: de computer vervangt de specifieke groene kleur door een foto of video.",
            kern: "1. Format & Script: Teams schrijven een strak draaiboek van max. 60 seconden.<br>2. Achtergronden: Zoek een dynamische weerkaart of nieuwsomgeving.<br>3. Kledingcheck: Géén groene kleding aan!<br>4. Opname & Mix: Neem de uitzending live op met Do Ink.",
            afsluiting: "Klassikale première op het digibord en reflectie op framing en nepnieuws in de media.",
            differentiatie: {
                uitdaging: "Voeg 'Picture-in-Picture' toe met een live schakeling naar een verslaggever ter plaatse.",
                ondersteuning: "Gebruik een voorgedrukt invul-script met vaste zinnen en pictogrammen."
            }
        };
    }

    // 2. 3D PENNEN
    if (tekst.includes('3d pen') || tekst.includes('3dpennen') || tekst.includes('filament') || tekst.includes('brug')) {
        return {
            tijd: "60 minuten",
            tijdsopbouw: { voorbereiding: "5 min", inleiding: "10 min", kern: "35 min", afsluiting: "15 min" },
            organisatie: "Duo's per 3D pen en hittebestendige tekenmat",
            dgDoelen: {
                domein: "Domein 2: Ontwerpen & Maken — Kerndoel 23a Creëren met technologie",
                kerndoelenWonderwijs: [
                    "Kerndoel 2: Ontwerpen en maken (23a) 'Combineert verschillende tools en technieken' (2D blauwdrukken, hittebestendige mallen en vloeibaar polymeer).",
                    "Kerndoel 1: Praktische vaardigheden (22a) 'Digitale systemen': Begrijpen hoe additive manufacturing (laag-voor-laag 3D-modelleren) werkt.",
                    "Kerndoel 2: Ontwerpen en maken (23b) 'Ruimtelijke constructielogica': Driehoeksverbindingen vs. vierkante dragers toepassen."
                ],
                leerlingDoelen: "De leerling kan: 1. Veilig werken met een 3D pen en PLA bioplastic. 2. Een dragend vakwerk ontwerpen met driehoeksconstructies. 3. Losse 2D-componenten in de ruimte aan elkaar lassen tot een stevig 3D-bouwwerk."
            },
            kistMateriaal: "Set van 12 ergonomische 3D pennen, veilige laagvoltage voedingen/kabels, siliconen hittebestendige tekenmatten met rasters, siliconen vingerbeschermers, nozzle-reinigers, ontwerpsjablonen",
            klasMateriaal: "PLA bioplastic filament (diverse kleuren), scharen, testgewichten of waterflesjes voor de sterktemeting, houten steunblokken",
            voorbereiding: "Sluit adapters aan op veilige stekkerdozen en leg de matjes klaar. Zorg voor goede ventilatie in het lokaal.",
            inleiding: "Veiligheidsinstructie: penpunt wordt 190°C, nooit aanraken! Demonstreer hoe je in 2D tekent en balkjes omhoog in de lucht trekt.",
            kern: "1. Blauwdruk: Schets een dragend vakwerk op papier met driehoeken.<br>2. 2D Zijkanten: Teken de zijkanten op het matje.<br>3. 3D Lassen: Zet ze rechtop en verbind ze met dwarse stutbalken.<br>4. Sterktetest: Meet hoeveel gewicht de brug kan dragen.",
            afsluiting: "Klassikale draagkrachtmeting tussen twee tafels. Bespreek waarom driehoeken constructief sterker zijn dan vierkanten.",
            differentiatie: {
                uitdaging: "Ontwerp een beweegbare ophaalbrug of een boogbrugconstructie.",
                ondersteuning: "Gebruik transparant bakpapier over voorgedrukte sjablonen."
            }
        };
    }

    // 3. BEE-BOT
    if (tekst.includes('bee-bot') || tekst.includes('beebot') || tekst.includes('bijtje')) {
        return {
            tijd: "45 minuten",
            tijdsopbouw: { voorbereiding: "5 min", inleiding: "10 min", kern: "25 min", afsluiting: "10 min" },
            organisatie: "Groepjes van 3 à 4 kleuters rondom een vloermat",
            dgDoelen: {
                domein: "Domein 2: Ontwerpen & Maken — Kerndoel 23b Programmeren",
                kerndoelenWonderwijs: [
                    "Kerndoel 2: Ontwerpen en maken (23b) 'Programmeren: ontdekt stappenplan en algoritme; zet stappen in volgorde en herstelt fouten'.",
                    "Kerndoel 1: Praktische vaardigheden (22a) 'Digitale systemen: hardwareknoppen bedienen, instructies invoeren en geheugen wissen'.",
                    "Kerndoel 1: Praktische vaardigheden (22c) 'Data: pictogrammen en symbolen koppelen aan fysieke acties'."
                ],
                leerlingDoelen: "De leerling kan: 1. Een stappenplan bedenken van punt A naar B. 2. Ruimtelijke begrippen (vooruit, links, rechts, achteruit) toepassen. 3. Begrijpen dat de robot eerst gewist moet worden ('X') voor een nieuwe route."
            },
            kistMateriaal: "6 gele Bee-Bot robots, laadstation met adapter, boerderij vloermat, schatkaart vloermat, fysieke richtingspijlen",
            klasMateriaal: "Houten blokken (als hekjes/obstakels), speelgoeddiertjes, schatkistjes/fiches",
            voorbereiding: "Laad de Bee-Bots vooraf op en leg de themamatten vlak op de grond of tafels.",
            inleiding: "Introduceer Bee-Bot in de kring. Laat kinderen zelf 'robot' spelen en commando's uitvoeren.",
            kern: "1. Plaats een schat en een obstakel.<br>2. Leg eerst de fysieke pijlenkaarten op een rij.<br>3. Tel de stappen hardop.<br>4. Voer de code in op Bee-Bot en druk op GO.<br>5. Foutje? Samen debuggen met het kruisje 'X'!",
            afsluiting: "Kringgesprek over computergeheugen en het belang van 'wissen' voor elke nieuwe start.",
            differentiatie: {
                uitdaging: "Programmeer een geheime route voor een ander groepje.",
                ondersteuning: "Loop de route eerst met een speelfiguurtje stap voor stap over de mat."
            }
        };
    }

    // 4. DASH & DOT ROBOT
    if (tekst.includes('dash') || tekst.includes('dot') || tekst.includes('robot dance')) {
        return {
            tijd: "60 minuten",
            tijdsopbouw: { voorbereiding: "10 min", inleiding: "15 min", kern: "30 min", afsluiting: "15 min" },
            organisatie: "Tweetallen of drietallen met 1 tablet en 1 Dash robot",
            dgDoelen: {
                domein: "Domein 2: Ontwerpen & Maken — Kerndoel 23b Programmeren",
                kerndoelenWonderwijs: [
                    "Kerndoel 2: Ontwerpen en maken (23b) 'Programmeren: sequenties ontwerpen, loops (herhalingen) toepassen en systematisch debuggen'.",
                    "Kerndoel 1: Praktische vaardigheden (22a) 'Digitale systemen: draadloze Bluetooth-koppeling en sensoraansturing'.",
                    "Kerndoel 3: De gedigitaliseerde wereld (24b) 'Jezelf en de ander: creatieve expressie en samenwerking in teams'."
                ],
                leerlingDoelen: "De leerling kan: 1. Een choreografie ontwerpen in blokcode. 2. Herhaallussen (loops) gebruiken op de beat van de muziek. 3. Systematisch bugs opsporen."
            },
            kistMateriaal: "Dash robots, laadkabels, oranje accessoires (konijnenoren/staart), optionele xylofoon en balwerper",
            klasMateriaal: "Tablets met app 'Blockly for Dash & Dot', schilderstape voor dansvloertjes, muziekbox",
            voorbereiding: "Laad de robots op, installeer de Blockly app en plak dansvlakken af met tape.",
            inleiding: "Demonstreer één dansmove met lichteffecten. Leg uit dat robots instructies nodig hebben (algoritme).",
            kern: "1. Dance Challenge: Ontwerp een routine van 30 seconden.<br>2. Gebruik herhaallussen voor efficiënte code.<br>3. Voeg geluiden en LED-effecten toe.<br>4. Test en corrigeer afstanden.",
            afsluiting: "De Wonderwijs Robot Dance Battle met klassikale jurering en reflectie.",
            differentiatie: {
                uitdaging: "Laat Dash reageren op de ingebouwde afstandssensor met een pirouette.",
                ondersteuning: "Gebruik fysieke pijlenkaarten om de routine eerst op tafel uit te leggen."
            }
        };
    }

    // 5. MAKEY MAKEY
    if (tekst.includes('makey') || tekst.includes('fruit') || tekst.includes('stroomkring')) {
        return {
            tijd: "60 minuten",
            tijdsopbouw: { voorbereiding: "10 min", inleiding: "15 min", kern: "25 min", afsluiting: "10 min" },
            organisatie: "Tweetallen per Makey Makey kit en laptop/Chromebook",
            dgDoelen: {
                domein: "Domein 1: Praktische Kennis — Kerndoel 22a Digitale Systemen",
                kerndoelenWonderwijs: [
                    "Kerndoel 1: Praktische vaardigheden (22a) 'Digitale systemen: begrijpen hoe invoerapparaten en gesloten elektrische stroomkringen met aarding werken'.",
                    "Kerndoel 2: Ontwerpen en maken (23a) 'Combineert verschillende tools en technieken': fysieke voorwerpen transformeren tot interactieve technologie.",
                    "Kerndoel 2: Ontwerpen en maken (23b) 'Programmeren': gebeurtenisgestuurde interactie ('Wanneer toets ingedrukt -> speel geluid')."
                ],
                leerlingDoelen: "De leerling kan: 1. Uitleggen wat het verschil is tussen geleiders en isolatoren. 2. Een gesloten stroomkring maken met aarding. 3. Fysieke voorwerpen koppelen aan interactieve computerprogramma's."
            },
            kistMateriaal: "Makey Makey printplaten, rode USB-kabels, sets gekleurde krokodillenklemmen, aardingsdraden",
            klasMateriaal: "Laptops/Chromebooks met Chrome browser, vers fruit (bananen, appels), potloden, aluminiumfolie",
            voorbereiding: "Sluit de Makey Makey boards aan op laptops en open de online piano app.",
            inleiding: "Demonstreer een banaan die piano speelt door zelf de aardingsdraad vast te houden. Leg gesloten stroomkringen uit.",
            kern: "1. Verbind de aarding (Earth) met je hand.<br>2. Sluit krokodillenklemmen aan op Space, Up, Down, Left, Right.<br>3. Test geleiding van verschillende voorwerpen in het lokaal.<br>4. Bouw een werkend instrument of interactieve quiz.",
            afsluiting: "Klassikale demonstratie van de meest creatieve instrumenten.",
            differentiatie: {
                uitdaging: "Bouw een custom game controller in Scratch met aluminiumfolie vloertegels.",
                ondersteuning: "Gebruik een eenvoudig testcircuit met alleen bananen en de online piano."
            }
        };
    }

    // 6. MICRO:BIT
    if (tekst.includes('micro:bit') || tekst.includes('microbit') || tekst.includes('stappen')) {
        return {
            tijd: "60 minuten",
            tijdsopbouw: { voorbereiding: "10 min", inleiding: "10 min", kern: "30 min", afsluiting: "10 min" },
            organisatie: "Duo's met 1 Micro:bit en 1 Chromebook/laptop",
            dgDoelen: {
                domein: "Domein 2: Ontwerpen & Maken — Kerndoel 23b Programmeren",
                kerndoelenWonderwijs: [
                    "Kerndoel 2: Ontwerpen en maken (23b) 'Programmeren: variabelen (teller + 1), sensordata (versnellingsmeter shake) en if/else-logica'.",
                    "Kerndoel 1: Praktische vaardigheden (22a) 'Digitale systemen: microprocessor, sensoren, LED-matrix en firmware flashen'.",
                    "Kerndoel 2: Ontwerpen en maken (23a) 'Combineert verschillende tools en technieken': programmeren en fysieke wearable koppelen."
                ],
                leerlingDoelen: "De leerling kan: 1. Een versnellingsmetersensor programmeren. 2. Een variabele aanmaken en ophogen met 1. 3. Een werkende wearable stappenteller maken en testen."
            },
            kistMateriaal: "Micro:bit v2 microcontrollers, batterijhouders (2x AAA), USB-kabels, elastische polsbanden, krokodillenklemmen",
            klasMateriaal: "Chromebooks met MakeCode editor, gymkleding of beweegruimte",
            voorbereiding: "Zorg dat de MakeCode pagina klaarstaat en de batterijhouders voorzien zijn van volle batterijen.",
            inleiding: "Bespreek hoe smartwatches stappen tellen met bewegingssensoren. Toon de versnellingsmeter op de Micro:bit.",
            kern: "1. Maak variabele 'stappen'.<br>2. Programmeer 'bij schudden -> verander stappen met 1'.<br>3. Toon het getal op het 5x5 LED-scherm.<br>4. Download het .hex bestand naar de Micro:bit.<br>5. Bevestig aan de enkel en loop een testrondje van 50 stappen!",
            afsluiting: "Vergelijk de gemeten stappen met de werkelijk getelde stappen en kalibreer de gevoeligheid.",
            differentiatie: {
                uitdaging: "Programmeer een feestelijk animatie-icoon en geluidje zodra de 100 stappen bereikt zijn.",
                ondersteuning: "Gebruik kant-en-klare codekaarten voor de blokkenstructuur."
            }
        };
    }

    // 7. LEGO SPIKE PRIME
    if (tekst.includes('spike prime') || tekst.includes('lego spike') || tekst.includes('afval')) {
        return {
            tijd: "90 minuten",
            tijdsopbouw: { voorbereiding: "10 min", inleiding: "15 min", kern: "45 min", afsluiting: "20 min" },
            organisatie: "Groepjes van 3: Constructeur, Software-engineer, Tester",
            dgDoelen: {
                domein: "Domein 2: Ontwerpen & Maken — Kerndoel 23b Programmeren",
                kerndoelenWonderwijs: [
                    "Kerndoel 2: Ontwerpen en maken (23b) 'Programmeren: complexe beslisstructuren (Als... Dan... Anders...), sensorkalibratie en servomotoraansturing'.",
                    "Kerndoel 2: Ontwerpen en maken (23a) 'Combineert verschillende tools en technieken: mechanische grijpers, hefbomen en optische sensoren'.",
                    "Kerndoel 3: De gedigitaliseerde wereld (24c) 'Samenleving en wereld: automatisering en robotica in circulaire economie'."
                ],
                leerlingDoelen: "De leerling kan: 1. Een geautomatiseerde sorteermachine ontwerpen en bouwen. 2. Een if/else-algoritme programmeren op basis van sensordata. 3. Uitleggen hoe industriële automatisering bijdraagt aan recycling."
            },
            kistMateriaal: "LEGO Spike Prime sets (grote hub, servomotoren, kleurensensor, afstandssensor, tandwielen, hefbomen)",
            klasMateriaal: "Laptops/Chromebooks met SPIKE app, gekleurde teststeentjes (geel = plastic, blauw = papier, rood = restafval)",
            voorbereiding: "Laad de hubs op en zet bakjes klaar met afval-steentjes.",
            inleiding: "Bespreek moderne recyclingfabrieken en het belang van sensoren om materialen te onderscheiden.",
            kern: "1. Bouw een sorteerarm met een servomotor.<br>2. Monteer de kleurensensor boven de sorteerplek.<br>3. Programmeer if/else: Geel -> Bak 1, Blauw -> Bak 2, Anders -> Bak 3.<br>4. Stresstest met 10 willekeurige blokjes.",
            afsluiting: "Presentatie van de sorteerstraten en reflectie op computer vision en AI in fabrieken.",
            differentiatie: {
                uitdaging: "Laat de ultrasone sensor meten wanneer een bak vol is en een waarschuwingsgeluid geven.",
                ondersteuning: "Geef een stroomdiagram van het beslisalgoritme mee."
            }
        };
    }

    // 8. PODCAST STUDIO
    if (tekst.includes('podcast') || tekst.includes('radio') || tekst.includes('interview')) {
        return {
            tijd: "75 minuten",
            tijdsopbouw: { voorbereiding: "10 min", inleiding: "15 min", kern: "35 min", afsluiting: "15 min" },
            organisatie: "Redactiegroepjes van 4: Presentator, Gast, Geluidstechnicus, Tijdwaarnemer",
            dgDoelen: {
                domein: "Domein 1: Praktische Kennis — Kerndoel 22b Digitale Media & Informatie",
                kerndoelenWonderwijs: [
                    "Kerndoel 1: Praktische vaardigheden (22b) 'Digitale media en info: journalistieke vraagstelling, bronbeoordeling en framing'.",
                    "Kerndoel 2: Ontwerpen en maken (23a) 'Combineert verschillende tools en technieken': mengpaneel, microfoons en live sound effects mixen.",
                    "Kerndoel 3: De gedigitaliseerde wereld (24a) 'Veiligheid & privacy: toestemming voor audio-opname en auteursrecht van muziek'."
                ],
                leerlingDoelen: "De leerling kan: 1. Een journalistiek interview voorbereiden met open vragen. 2. Professionele audioapparatuur bedienen. 3. Een boeiende audio-opname maken met jingles en strakke timing."
            },
            kistMateriaal: "Podcast mengtafel met sound pads, broadcast condensatormicrofoons op bureauarmen, popfilters, over-ear studiokoptelefoons, XLR-kabels, SD-kaart",
            klasMateriaal: "Laptop/Chromebook met Audacity of Soundtrap, kladblokken voor het draaiboek",
            voorbereiding: "Zet de set klaar in een rustige hoek en test de microfoonkanalen.",
            inleiding: "Luister naar een fragment van 1 minuut uit een jeugdpodcast. Bespreek microfoondiscipline en open versus gesloten vragen.",
            kern: "1. Kies een prikkelend thema.<br>2. Maak een strak draaiboek (Jingle -> Vraag 1-3 -> Dilemma -> Outro).<br>3. Wijs geluidseffecten toe onder de sound pads.<br>4. Neem de podcast van maximaal 5 minuten op in één take!",
            afsluiting: "Klassikaal luistercafé met tops en tips op presentatie en dynamiek.",
            differentiatie: {
                uitdaging: "Componeer een eigen jingle met rechtenvrije loops.",
                ondersteuning: "Gebruik een vragenkaart met 10 sterke starters voor open interviewvragen."
            }
        };
    }

    // 9. PIXIMAKEY
    if (tekst.includes('piximakey') || tekst.includes('stop-motion') || tekst.includes('animatie')) {
        return {
            tijd: "75 minuten",
            tijdsopbouw: { voorbereiding: "10 min", inleiding: "15 min", kern: "35 min", afsluiting: "15 min" },
            organisatie: "Creatieve filmteams van 3: Animator, Cameraregisseur, Scenarist",
            dgDoelen: {
                domein: "Domein 2: Ontwerpen & Maken — Kerndoel 23a Creëren met technologie",
                kerndoelenWonderwijs: [
                    "Kerndoel 2: Ontwerpen en maken (23a) 'Combineert verschillende tools en technieken: decorbouw, kleifiguren en digitale stop-motion frame-capturing'.",
                    "Kerndoel 1: Praktische vaardigheden (22b) 'Digitale media en info: filmcontinuïteit, camerastandpunten en visuele storytelling'."
                ],
                leerlingDoelen: "De leerling kan: 1. Een kort storyboard ontwerpen met begin, midden en eind. 2. De stop-motion techniek (beeld-voor-beeld) toepassen met 12 frames per seconde. 3. Geduldig millimeter-verplaatsingen maken voor een vloeiende animatie."
            },
            kistMateriaal: "Houten Piximakey studio koffers met verstelbare tablet/telefoonstandaard, achtergrondvellen, modelleerklei, spatels",
            klasMateriaal: "Tablets/smartphones met de gratis Piximakey animatie app, LEGO minifiguren, papieren knutselspullen",
            voorbereiding: "Plaats de Piximakey studio's stevig op tafels en zorg voor stabiel licht.",
            inleiding: "Toon een korte stop-motion film (bijv. Shaun het Schaap). Laat zien dat 1 seconde film uit 12 losse foto's bestaat.",
            kern: "1. Storyboard van 6 scènes tekenen.<br>2. Kleipoppetjes en decors boetseren.<br>3. Tablet stabiel in de houder klemmen.<br>4. Beeld-voor-beeld opnemen met millimeter-aanpassingen met de onion-skin functie.<br>5. Geluidseffecten en stemmen inspreken.",
            afsluiting: "Wonderwijs Filmfestival: bekijk elkaars animaties op het grote scherm.",
            differentiatie: {
                uitdaging: "Voeg camerabewegingen (panning) toe door de camera op een rails te schuiven.",
                ondersteuning: "Gebruik kant-en-klare LEGO figuurtjes in plaats van klei."
            }
        };
    }

    // 10. OZOBOT
    if (tekst.includes('ozobot') || tekst.includes('kleurcode') || tekst.includes('doolhof')) {
        return {
            tijd: "60 minuten",
            tijdsopbouw: { voorbereiding: "5 min", inleiding: "15 min", kern: "30 min", afsluiting: "10 min" },
            organisatie: "Tweetallen met 1 Ozobot en stiften",
            dgDoelen: {
                domein: "Domein 2: Ontwerpen & Maken — Kerndoel 23b Programmeren",
                kerndoelenWonderwijs: [
                    "Kerndoel 2: Ontwerpen en maken (23b) 'Programmeren: optische kleurcodes (snelheid, richting, spins) en algoritmes ontwerpen'.",
                    "Kerndoel 1: Praktische vaardigheden (22a) 'Digitale systemen: optische lijnsensoren en kalibratie op papier'."
                ],
                leerlingDoelen: "De leerling kan: 1. Zwarte lijnsporen tekenen die optische sensoren kunnen volgen. 2. Kleurvolgordes (rood-groen-blauw) gebruiken als programmeerinstructies. 3. Doolhoven ontwerpen met logische kruispunten."
            },
            kistMateriaal: "Ozobot Evo / Bit robotjes in laadetui, set officiële kleurcode-stiften (zwart, rood, groen, blauw), kalibratiekaarten",
            klasMateriaal: "Wit A4/A3 papier, linialen, stiften",
            voorbereiding: "Laad de robotjes op en leg wit papier en stiften klaar.",
            inleiding: "Demonstreer hoe de Ozobot een zwarte lijn volgt en reageert met licht op gekleurde vakjes.",
            kern: "1. Teken een doorlopende zwarte lijn van 5 mm dikte.<br>2. Voeg een turbocode (blauw-groen-rood) in.<br>3. Ontwerp een doolhof met 3 mogelijke uitgangen.<br>4. Test en kalibreer op de zwarte stip.",
            afsluiting: "Ozobot Grand Prix: wie navigeert het doolhof in de snelste tijd?",
            differentiatie: {
                uitdaging: "Programmeer Ozobot via OzoBlockly in de webbrowser.",
                ondersteuning: "Gebruik voorgedrukte doolhofbladen met stippellijnen."
            }
        };
    }

    // 11. CLASSVR
    if (tekst.includes('classvr') || tekst.includes('vr') || tekst.includes('virtual reality') || tekst.includes('expeditie')) {
        return {
            tijd: "60 minuten",
            tijdsopbouw: { voorbereiding: "10 min", inleiding: "10 min", kern: "30 min", afsluiting: "10 min" },
            organisatie: "Tweetallen: om en om 10 minuten kijken en noteren",
            dgDoelen: {
                domein: "Domein 1: Praktische Kennis — Kerndoel 22b Digitale Media & Informatie",
                kerndoelenWonderwijs: [
                    "Kerndoel 1: Praktische vaardigheden (22b) 'Digitale media en info: kritisch onderzoeken hoe virtuele werelden (VR, AR, simulaties) onze waarneming beïnvloeden'.",
                    "Kerndoel 1: Praktische vaardigheden (22a) 'Digitale systemen: gyroscopen, sensoren en stereoscopische lenzen die 3D diepte creëren'.",
                    "Kerndoel 3: De gedigitaliseerde wereld (24b) 'Jezelf en de ander: gezonde kijkdiscipline en schermbalans'."
                ],
                leerlingDoelen: "De leerling kan: 1. Uitleggen hoe Virtual Reality een 3D-diepte illusie wekt. 2. Gerichte onderzoeksvragen beantwoorden op basis van een virtuele verkenning. 3. Kritisch reflecteren op de kansen en gevaren van virtuele werelden."
            },
            kistMateriaal: "ClassVR virtual reality brillen in transportkoffer met ingebouwd snellader-systeem, docententablet met ClassVR beheerportaal",
            klasMateriaal: "Klassikale werkbladen over het lesthema (bijv. menselijk lichaam, zonnestelsel), potloden, stabiel schoolnetwerk",
            voorbereiding: "Controleer batterijen en wifi-verbinding en laad de afspeellijst in het docentenportaal.",
            inleiding: "Kijkprotocol: zittend rondkijken, bril met twee handen vasthouden. Leg kort de werking van stereoscopisch zicht uit.",
            kern: "1. Synchrone lancering via het docentenportaal.<br>2. Onderzoeker A verkent de 3D-wereld op focuspunten.<br>3. Co-piloot B stelt vragen vanaf het werkblad.<br>4. Na 10 minuten wisselen van rol.<br>5. Schetsen van de waarnemingen.",
            afsluiting: "Klassikaal napraten over het verschil tussen een 2D schoolboek en een 3D virtuele ervaring.",
            differentiatie: {
                uitdaging: "Onderzoek hoe chirurgen of piloten VR gebruiken in professionele trainingen.",
                ondersteuning: "Kortere sessies van 3-5 minuten voor leerlingen die gevoelig zijn voor beweging."
            }
        };
    }

    // 12. STANDAARD TEMPLATE VOOR OVERIGE KISTEN
    return {
        tijd: "60 minuten",
        tijdsopbouw: { voorbereiding: "10 min", inleiding: "15 min", kern: "25 min", afsluiting: "10 min" },
        organisatie: "Tweetallen of groepjes van 4",
        dgDoelen: {
            domein: "Domein 2: Ontwerpen & Maken — Kerndoel 23a Creëren met technologie",
            kerndoelenWonderwijs: [
                "Kerndoel 2: Ontwerpen en maken (23a) 'Combineert verschillende tools en technieken'.",
                "Kerndoel 1: Praktische vaardigheden (22a) 'Digitale systemen: bediening en doelgericht gebruik'."
            ],
            leerlingDoelen: "De leerling kan doelgericht experimenteren met het materiaal en samenwerken aan een creatieve oplossing."
        },
        kistMateriaal: `Verwonderlab leskist '${kistNaam}' met bijbehorende accessoires en handleiding`,
        klasMateriaal: "Digibord, tablets of laptops, schrijfspullen",
        voorbereiding: "Zet de materialen klaar en controleer de werking.",
        inleiding: "Activeer voorkennis en bespreek de doelen van de les.",
        kern: "Leerlingen gaan actief en onderzoekend aan de slag in tweetallen.",
        afsluiting: "Bespreek de resultaten klassikaal.",
        differentiatie: { uitdaging: "Geef een verdiepende ontwerpopdracht.", ondersteuning: "Bied extra stappenondersteuning." }
    };
};

window.getPrimaireDgDoelVoorIdee = function(idee) {
    if (idee && idee.lesbrief && idee.lesbrief.dgDoelen && idee.lesbrief.dgDoelen.kerndoelenWonderwijs && idee.lesbrief.dgDoelen.kerndoelenWonderwijs.length > 0) {
        return idee.lesbrief.dgDoelen.kerndoelenWonderwijs[0];
    }
    const kistNaam = (idee ? (idee.kistNaam || window.detecteerKistNaam(idee.titel, idee.beschrijving)) : '').toLowerCase();
    const tekst = ((idee ? ((idee.titel || '') + ' ' + (idee.beschrijving || '')) : '') + ' ' + kistNaam).toLowerCase();

    if (tekst.includes('green screen') || tekst.includes('greenscreen') || tekst.includes('journaal') || tekst.includes('weerbericht')) {
        return "Kerndoel 2: Ontwerpen en maken (23a) 'Combineert verschillende tools en technieken' & 22b Digitale media en info";
    }
    if (tekst.includes('3d pen') || tekst.includes('3dpennen') || tekst.includes('3d print') || tekst.includes('filament') || tekst.includes('brug')) {
        return "Kerndoel 2: Ontwerpen en maken (23a) 'Combineert verschillende tools en technieken' & 22a Digitale systemen";
    }
    if (tekst.includes('dash') || tekst.includes('robot dance') || tekst.includes('dans')) {
        return "Kerndoel 2: Ontwerpen en maken (23b) 'Programmeren: loops en sequenties' & 22a Hardwarekoppeling";
    }
    if (tekst.includes('bee-bot') || tekst.includes('beebot') || tekst.includes('schat')) {
        return "Kerndoel 2: Ontwerpen en maken (23b) 'Programmeren: stappenplan & algoritme' & 22a Knoppenbediening";
    }
    if (tekst.includes('makey') || tekst.includes('fruit') || tekst.includes('stroomkring')) {
        return "Kerndoel 1: Praktische vaardigheden (22a) 'Digitale systemen: stroomkringen & geleiding' & 23a Creëren";
    }
    if (tekst.includes('micro:bit') || tekst.includes('microbit') || tekst.includes('stappen')) {
        return "Kerndoel 2: Ontwerpen en maken (23b) 'Programmeren: sensordata & variabelen' & 22a Microcontrollers";
    }
    if (tekst.includes('spike essential') || tekst.includes('kermis')) {
        return "Kerndoel 2: Ontwerpen en maken (23a) 'Creëren met technologie & mechanica' & 23b Programmeren";
    }
    if (tekst.includes('spike prime') || tekst.includes('afval') || tekst.includes('sorteerder')) {
        return "Kerndoel 2: Ontwerpen en maken (23b) 'Programmeren: if/else beslisstructuren' & 23a Constructies";
    }
    if (tekst.includes('podcast') || tekst.includes('radio') || tekst.includes('interview')) {
        return "Kerndoel 1: Praktische vaardigheden (22b) 'Digitale media & interviews' & 23a 'Audio-montage'";
    }
    if (tekst.includes('piximakey') || tekst.includes('stop-motion') || tekst.includes('animatie')) {
        return "Kerndoel 2: Ontwerpen en maken (23a) 'Creëren met technologie & stop-motion' & 22b Digitale media";
    }
    if (tekst.includes('ozobot') || tekst.includes('doolhof') || tekst.includes('kleurcode')) {
        return "Kerndoel 2: Ontwerpen en maken (23b) 'Programmeren met kleurcodes' & 22a Optische sensoren";
    }
    if (tekst.includes('classvr') || tekst.includes('vr') || tekst.includes('expeditie')) {
        return "Kerndoel 1: Praktische vaardigheden (22b) 'Digitale media: immersive VR & 3D' & 24b Balans";
    }
    return "Kerndoel 2: Ontwerpen en maken (23a) 'Combineert verschillende tools en technieken'";
};

const defaultWonderwijsPeriodes = [
    { id: 1, naam: "Periode 1 schooljaar 2026/2027", start: "2026-08-24", eind: "2026-10-02" },
    { id: 2, naam: "Periode 2 schooljaar 2026/2027", start: "2026-10-05", eind: "2026-11-13" },
    { id: 3, naam: "Periode 3 schooljaar 2026/2027", start: "2026-11-16", eind: "2026-12-18" },
    { id: 4, naam: "Periode 4 schooljaar 2026/2027", start: "2026-12-21", eind: "2027-02-05" },
    { id: 5, naam: "Periode 5 schooljaar 2026/2027", start: "2027-02-08", eind: "2027-03-26" },
    { id: 6, naam: "Periode 6 schooljaar 2026/2027", start: "2027-03-29", eind: "2027-05-14" },
    { id: 7, naam: "Periode 7 schooljaar 2026/2027", start: "2027-05-17", eind: "2027-07-02" },
    { id: 8, naam: "Periode 8 schooljaar 2026/2027", start: "2027-07-05", eind: "2027-07-16" }
];

window.getPeriodeNummer = function(p) {
    if (!p) return null;
    const rawId = p.id != null ? String(p.id).trim() : '';
    if (/^[1-8]$/.test(rawId)) return parseInt(rawId, 10);
    const naam = p.naam != null ? String(p.naam) : '';
    const m = naam.match(/periode\s*(\d+)/i);
    if (m) {
        const n = parseInt(m[1], 10);
        if (n >= 1 && n <= 8) return n;
    }
    return null;
};

window.deduplicatePeriodes = function(lijst) {
    if (!Array.isArray(lijst)) return [];
    const gezieneNummers = new Set();
    const gezieneNamen = new Set();
    const uniek = [];

    // Filter eerst expliciet verwijderde periodes
    const vPeriodes = (typeof verwijderdePeriodes !== 'undefined' && Array.isArray(verwijderdePeriodes)) ? verwijderdePeriodes : [];
    const gefilterd = lijst.filter(p => p && !vPeriodes.includes(String(p.id)) && (!p._docId || !vPeriodes.includes(p._docId)));

    for (const p of gefilterd) {
        const pNum = window.getPeriodeNummer(p);
        if (pNum !== null) {
            if (gezieneNummers.has(pNum)) {
                continue; // Dubbele periode overslaan
            }
            gezieneNummers.add(pNum);
            const refDefault = defaultWonderwijsPeriodes.find(dp => dp.id === pNum);
            uniek.push({
                ...p,
                id: pNum,
                naam: p.naam && p.naam.trim() ? p.naam.trim() : `Periode ${pNum} schooljaar 2026/2027`,
                start: p.start || (refDefault ? refDefault.start : ''),
                eind: p.eind || (refDefault ? refDefault.eind : '')
            });
        } else {
            const schoneNaam = (p.naam || '').trim().toLowerCase();
            const sleutel = schoneNaam || String(p.id);
            if (gezieneNamen.has(sleutel)) continue;
            gezieneNamen.add(sleutel);
            uniek.push(p);
        }
    }

    // Zorg dat de officiële 8 Wonderwijs periodes altijd bestaan tenzij expliciet verwijderd
    defaultWonderwijsPeriodes.forEach(dp => {
        if (vPeriodes.includes(String(dp.id))) return;
        const bestaatAl = uniek.some(p => window.getPeriodeNummer(p) === dp.id);
        if (!bestaatAl) {
            uniek.push({ ...dp });
        }
    });

    // Sorteer altijd canoniek chronologisch: 1 t/m 8
    uniek.sort((a, b) => {
        const numA = window.getPeriodeNummer(a) || 999;
        const numB = window.getPeriodeNummer(b) || 999;
        if (numA !== numB) return numA - numB;
        return (parseInt(a.id, 10) || 0) - (parseInt(b.id, 10) || 0);
    });

    return uniek;
};


window.formatteerDatumNL = function(datumStr) {
    if (!datumStr) return '-';
    if (/^\d{2}-\d{2}-\d{4}$/.test(datumStr)) return datumStr;
    const delen = String(datumStr).split('T')[0].split('-');
    if (delen.length === 3 && delen[0].length === 4) {
        return `${delen[2]}-${delen[1]}-${delen[0]}`;
    }
    const d = new Date(datumStr);
    if (!isNaN(d.getTime())) {
        const dag = String(d.getDate()).padStart(2, '0');
        const mnd = String(d.getMonth() + 1).padStart(2, '0');
        const jr = d.getFullYear();
        return `${dag}-${mnd}-${jr}`;
    }
    return datumStr;
};

const defaultWonderwijsScholen = [
    { id: 1, naam: "Binnenstebuiten" },
    { id: 2, naam: "De Wegwijzer" },
    { id: 3, naam: "Tuin 17" },
    { id: 4, naam: "Sint Jacobusschool" },
    { id: 5, naam: "Sterrenbos" },
    { id: 6, naam: "SamSam" },
    { id: 7, naam: "Esdoorn" },
    { id: 8, naam: "Startblok" },
    { id: 9, naam: "Regenboog" },
    { id: 10, naam: "Elstar" },
    { id: 11, naam: "Stap voor Stap" },
    { id: 12, naam: "Holthuus" },
    { id: 13, naam: "Kameleon" },
    { id: 14, naam: "Abacus" },
    { id: 15, naam: "Tichelaar" },
    { id: 16, naam: "(ver)Wonderlab" },
    { id: 17, naam: "Sunte Werfert" },
    { id: 18, naam: "Okkernoot" }
];

window.vindPeriode = function(r) {
    if (!r) return { id: 0, naam: "Onbekende periode", start: "", eind: "" };
    
    // 1. Zoek op periodeId (nummer of string)
    if (r.periodeId !== undefined && r.periodeId !== null && r.periodeId !== "") {
        let p = periodes.find(x => x.id == r.periodeId || String(x.id) === String(r.periodeId));
        if (p) return p;
    }
    
    // 2. Zoek op tekstuele naam in r.periode of r.periodeNaam
    const pNaam = r.periodeNaam || r.periode;
    if (pNaam && pNaam !== "Verwijderde periode") {
        let p = periodes.find(x => x.naam && x.naam.trim().toLowerCase() === pNaam.trim().toLowerCase());
        if (p) return p;
        
        // Match op cijfer in Periode X
        let match = String(pNaam).match(/Periode\s*(\d+)/i);
        if (match) {
            let p2 = periodes.find(x => x.id == match[1] || String(x.id) === match[1] || (x.naam && x.naam.includes("Periode " + match[1])));
            if (p2) return p2;
        }
    }
    
    // 3. Fallback: zoek in defaultWonderwijsPeriodes op periodeId
    const pNum = parseInt(r.periodeId);
    if (!isNaN(pNum) && pNum >= 1 && pNum <= 8) {
        const dp = defaultWonderwijsPeriodes.find(x => x.id === pNum);
        if (dp) return dp;
        return { id: pNum, naam: `Periode ${pNum} schooljaar 2026/2027`, start: "", eind: "" };
    }
    
    // 4. Als pNaam een geldige string is
    if (pNaam && pNaam !== "Verwijderde periode") {
        return { id: r.periodeId || 0, naam: pNaam, start: "", eind: "" };
    }
    
    // 5. Fallback als er een periodeId is
    if (r.periodeId) {
        return { id: r.periodeId, naam: `Periode ${r.periodeId} schooljaar 2026/2027`, start: "", eind: "" };
    }
    
    return { id: 0, naam: "Periode schooljaar 2026/2027", start: "", eind: "" };
};

let verwijderdePeriodes = safeGetLocal('ww_verwijderde_periodes_v1', []);
let rawLoadedPeriodes = safeGetLocal('ww_periodes_v11', defaultWonderwijsPeriodes);
let periodes = window.deduplicatePeriodes(rawLoadedPeriodes);

let scholen = safeGetLocal('ww_scholen_v1', defaultWonderwijsScholen);
defaultWonderwijsScholen.forEach(ds => {
    if (!scholen.some(s => s.naam.toLowerCase() === ds.naam.toLowerCase())) scholen.push(ds);
});

let verwijderdeReserveringen = safeGetLocal('ww_verwijderde_reserveringen_v1', ['5014']);
if (!verwijderdeReserveringen.includes('5014')) verwijderdeReserveringen.push('5014');
let reserveringen = safeGetLocal('ww_reserveringen_v11', []);
reserveringen = reserveringen.filter(r => {
    if (!r) return false;
    const idStr = String(r.id);
    if (verwijderdeReserveringen.includes(idStr)) return false;
    if (r._docId && verwijderdeReserveringen.includes(r._docId)) return false;
    if (idStr === '5014') return false;
    if (r.leerkracht === 'Test' && r.aanvragerEmail === 'JHendriks@wonderwijs.nl') return false;
    return true;
});

window.cleanKistNaam = function(s) {
    if (!s) return '';
    return s.toLowerCase()
        .replace(/\(.*?\)/g, '')
        .replace(/groepsset/gi, '')
        .replace(/education/gi, '')
        .replace(/&/g, '')
        .replace(/dot/gi, '')
        .replace(/robot/gi, '')
        .replace(/[^a-z0-9]/g, '')
        .trim();
};

window.getKistNumber = function(name) {
    if (!name) return null;
    const m = name.match(/(?:set|nr\.?|pakket|groot|klein|\b)\s*([0-9]+|[a-b])(?:\b|\))/i);
    return m ? m[1].toLowerCase() : null;
};

window.isZelfdeKist = function(kistA, kistB, kistIdA, kistIdB) {
    if (kistB && typeof kistB === 'object') {
        if (kistIdA && kistB.id && String(kistIdA) === String(kistB.id)) return true;
        kistB = kistB.naam || kistB.titel || '';
    }
    if (kistA && typeof kistA === 'object') {
        if (kistA.id && kistIdB && String(kistA.id) === String(kistIdB)) return true;
        kistA = kistA.naam || kistA.titel || '';
    }

    if (kistIdA && kistIdB && String(kistIdA) === String(kistIdB)) return true;
    if (!kistA || !kistB) return false;

    // Vergelijk exact (case-insensitive en genormaliseerde spaties), zodat varianten
    // zoals "Intelino groepsset" vs "Intelino groepsset (4 items)" of
    // "Infento Talent Kit" vs "Infento: discovery set (groepsset)" strikt gescheiden blijven.
    const normA = kistA.toLowerCase().replace(/\s+/g, ' ').trim();
    const normB = kistB.toLowerCase().replace(/\s+/g, ' ').trim();
    return normA === normB;
};

window.isKistGereserveerdInPeriode = function(kistNaam, periodeId, kistId) {
    if (!kistNaam && !kistId) return false;
    const targetPId = parseInt(periodeId);
    if (isNaN(targetPId)) return false;

    if (typeof reserveringen === 'undefined' || !Array.isArray(reserveringen)) return false;
    const bezettingLijst = Array.isArray(window.publiekeBezetting) ? window.publiekeBezetting : [];
    const bronLijst = [...reserveringen, ...bezettingLijst];

    return bronLijst.some(r => {
        if (!r || r.status === 'Afgewezen') return false;

        let matchPeriode = false;
        if (r.periodeId && parseInt(r.periodeId) === targetPId) {
            matchPeriode = true;
        } else if (typeof window.vindPeriode === 'function') {
            const pObj = window.vindPeriode(r);
            if (pObj && parseInt(pObj.id) === targetPId) matchPeriode = true;
        }
        if (!matchPeriode) {
            const pStr = (r.periodeNaam || r.periode || '').toString();
            const m = pStr.match(/Periode\s*(\d+)/i);
            if (m && parseInt(m[1]) === targetPId) matchPeriode = true;
        }
        if (!matchPeriode) return false;

        return window.isZelfdeKist(r.kist, kistNaam, r.kistId, kistId);
    });
};
let beheerdersLijst = safeGetLocal('ww_beheerders_v1', []); 
let mijnFavorieten = safeGetLocal('ww_favorieten_v1', []); 
let meldingen = safeGetLocal('ww_meldingen_v1', []); 
let feedbackLijst = safeGetLocal('ww_feedback_v1', []);
const defaultFeedbackConfig = {
    titel: "Hoe is het lesmateriaal bevallen?",
    ondertitel: "Jouw ervaring helpt ons om het Verwonderlab continu te verbeteren en inspiratie te delen met collega-leerkrachten!",
    bedankTitel: "Hartelijk dank voor je feedback!",
    bedankTekst: "We hebben jouw ervaringen, tips en eventuele foto's succesvol ontvangen. Mede dankzij jouw input kunnen we het lesmateriaal in het Verwonderlab continu verbeteren en collega's binnen Wonderwijs inspireren!",
    secties: {
        sterren: { actief: true, titel: "⭐ 1. Algemene beoordeling", toelichting: "Hoe beoordeel je deze leskist over het geheel genomen?" },
        enthousiasme: { 
            actief: true, 
            titel: "👥 2. Ervaring & enthousiasme in de klas", 
            toelichting: "Hoe hebben de leerlingen het werken met dit materiaal ervaren?",
            opties: ["🤩 Zeer enthousiast!", "🙂 Positief & betrokken", "😐 Wisselende reacties", "😕 Moeite met motiveren"]
        },
        compleetheid: {
            actief: true,
            label: "Kwaliteit & compleetheid van de kist:",
            opties: ["✅ Helemaal compleet & gebruiksklaar", "⚠️ Er ontbrak een klein onderdeel", "🔧 Technisch mankement ervaren"]
        },
        toelichting: {
            actief: true,
            label: "Toelichting of ervaringen uit de les:",
            placeholder: "Vertel in een paar zinnen hoe de lessen zijn verlopen. Wat werkte fantastisch en wat kan een volgende leerkracht helpen?"
        },
        dgDoelen: {
            actief: true,
            titel: "🎯 3. Doelen Digitale Geletterdheid (DG)",
            toelichting: "Aan welke domeinen en vaardigheden uit de leerlijn Digitale Geletterdheid is tijdens dit project gewerkt?",
            domeinen: [
                { icoon: "🧠", titel: "Computational Thinking", sub: "Algoritmes, probleemoplossend denken, logica, debuggen en robots programmeren." },
                { icoon: "💻", titel: "ICT-basisvaardigheden", sub: "Hardware en sensoren bedienen, iPads/laptops, opslag en softwarefuncties verkennen." },
                { icoon: "🌐", titel: "Mediawijsheid", sub: "Online veiligheid, privacy, samenwerken, omgangsvormen en media-creatie (bijv. podcast/video)." },
                { icoon: "🔍", titel: "Informatievaardigheden", sub: "Gericht zoeken, informatie selecteren, presenteren en de betrouwbaarheid van bronnen beoordelen." }
            ],
            opdrachtLabel: "Specifieke lesopdracht of kerndoel (optioneel):",
            opdrachtPlaceholder: "Bijv. Een danswedstrijd geprogrammeerd of een stop-motion journaal over het thema 'Natuur' gemaakt"
        },
        fotos: {
            actief: true,
            titel: "📸 4. Foto's & Resultaten delen (Optioneel)",
            toelichting: "Deel foto's van leerlingen aan het werk, van het bouwwerk of het eindresultaat.",
            avg: "* Let op AVG: gezichten van leerlingen uitsluitend delen conform toestemming binnen jullie school."
        },
        onedrive: {
            actief: true,
            label: "Of deel een link naar jullie school SharePoint / OneDrive foto-map:"
        },
        quote: {
            actief: true,
            label: "Quote van een leerling of gouden tip (optioneel):",
            placeholder: "Bijv. 'Juf, mogen we morgen weer programmeren met de robots?'"
        }
    },
    extraVragen: []
};

let feedbackConfig = safeGetLocal('ww_feedback_config_v1', defaultFeedbackConfig);
if (!feedbackConfig.secties) feedbackConfig.secties = defaultFeedbackConfig.secties;
if (!feedbackConfig.extraVragen) feedbackConfig.extraVragen = [];

const defaultEmailTemplates = {
    goedkeuring: {
        onderwerp: "✅ Goedgekeurd: Reservering {kist} - Verwonderlab Wonderwijs",
        tekst: `Beste {naam},

Goed nieuws! Je reserveringsaanvraag voor '{kist}' via het Verwonderlab Portaal is goedgekeurd door de beheerder.

Reserveringsdetails:
• Lesmateriaal: {kist}
• Periode: {periode}
• Locatie / School: {school}
• Status: Goedgekeurd

Je kunt het materiaal op de afgesproken startdatum ophalen. Zorg ervoor dat het materiaal aan het einde van de periode weer compleet en netjes wordt ingeleverd voor de volgende leerkracht.

Bekijk je reserveringen en tips in het Verwonderlab Portaal:
{portal_link}

Met vriendelijke groet,
{beheerder}
Verwonderlab Wonderwijs
Afzender: verwonderlab@wonderwijs.nl`
    },
    feedback: {
        onderwerp: "Hoe is {kist} bevallen? Deel je ervaring en foto's met het Verwonderlab!",
        tekst: `Beste {naam},

Wat ontzettend leuk dat je onlangs {kist} hebt gebruikt in de klas tijdens {periode}!

Om het Verwonderlab en ons aanbod binnen Stichting Wonderwijs continu te verbeteren en inspiratie te verzamelen voor collega-leerkrachten, zijn we erg benieuwd naar jouw ervaringen.

Zou je via onderstaande link ons korte feedbackformulier willen invullen?
{feedback_link}

In het formulier kun je onder andere delen:
• Hoe het materiaal is bevallen en hoe enthousiast de leerlingen waren
• Eventuele tips voor collega's of leuke foto's/quotes uit de les (optioneel)

Het invullen duurt slechts 2 minuten en je helpt het Verwonderlab en je collega's er enorm mee!

Alvast hartelijk dank voor je inzet en enthousiasme!

Met vriendelijke groet,

Het Verwonderlab Team
Stichting Wonderwijs`
    }
};

let emailTemplates = safeGetLocal('ww_email_templates_v1', defaultEmailTemplates);
if (!emailTemplates.goedkeuring) emailTemplates.goedkeuring = defaultEmailTemplates.goedkeuring;
if (!emailTemplates.feedback) emailTemplates.feedback = defaultEmailTemplates.feedback;

// Saniteer verwijderde materialen: UITSLUITEND echte IDs bewaren (nooit titels/namen)
let rawVerwijderdeMaterialen = safeGetLocal('ww_verwijderde_materialen_v1', []);
let verwijderdeMaterialen = (Array.isArray(rawVerwijderdeMaterialen) ? rawVerwijderdeMaterialen : [])
    .map(s => String(s).trim())
    .filter(s => /^\d+$/.test(s) || (/^[a-zA-Z0-9_-]{12,40}$/.test(s) && !s.includes(' ')));
localStorage.setItem('ww_verwijderde_materialen_v1', JSON.stringify(verwijderdeMaterialen));

let leskisten = safeGetLocal('ww_leskisten_v15', []);
leskisten = leskisten.filter(k => k && !verwijderdeMaterialen.includes(String(k.id)) && (!k._docId || !verwijderdeMaterialen.includes(k._docId)));

// ==========================================
// MENU ZICHTBAARHEID CONFIGURATIE (VOOR MEDEWERKERS)
// ==========================================
const defaultMenuConfig = {
    "/": { id: "/", naam: "Dashboard", icoon: "📊", zichtbaar: true, vergrendeld: true, beschrijving: "Startpagina met overzicht, agenda en statistieken." },
    "/reserveren": { id: "/reserveren", naam: "Leskisten & reserveren", icoon: "📦", zichtbaar: true, vergrendeld: false, beschrijving: "Uitleensysteem voor alle leskisten en apparatuur." },
    "/elearning": { id: "/elearning", naam: "E-Learning", icoon: "🎓", zichtbaar: true, vergrendeld: false, beschrijving: "Interactieve cursussen en microlearnings voor leerkrachten." },
    "/leerlijnen": { id: "/leerlijnen", naam: "Leerlijn digitale geletterdheid", icoon: "🧭", zichtbaar: true, vergrendeld: false, beschrijving: "Doelen en doorlopende leerlijn groep 1 t/m 8." },
    "/handreiking": { id: "/handreiking", naam: "Handreiking digitale geletterdheid", icoon: "📖", zichtbaar: true, vergrendeld: false, beschrijving: "PDF-viewer en didactische handleiding." },
    "/lesideeen": { id: "/lesideeen", naam: "Lesideeën & inspiratie", icoon: "💡", zichtbaar: true, vergrendeld: false, beschrijving: "Kant-en-klare lesbrieven en inspiratie voor in de klas." }
};

let rawMenu = safeGetLocal('ww_menu_config_v1', null);
let menuConfig = { ...defaultMenuConfig };
if (rawMenu && typeof rawMenu === 'object') {
    if (rawMenu.configJson) {
        try { rawMenu = JSON.parse(rawMenu.configJson); } catch(e) {}
    } else if (Array.isArray(rawMenu.items)) {
        const temp = {};
        rawMenu.items.forEach(it => { if (it && it.id) temp[it.id] = it; });
        rawMenu = temp;
    }
    Object.keys(menuConfig).forEach(k => {
        if (rawMenu[k] && typeof rawMenu[k].zichtbaar === 'boolean') {
            menuConfig[k].zichtbaar = rawMenu[k].zichtbaar;
        }
    });
}

function getHuidigeGebruikerId() {
    const email = (localStorage.getItem('ww_huidige_email') || '').toLowerCase().trim();
    return email ? email.replace(/[@.]/g, '_') : 'gastdocent';
}

function laadGebruikerElearningProgress() {
    const uid = getHuidigeGebruikerId();
    const userSpecific = safeGetLocal('ww_elearning_progress_' + uid, null);
    if (userSpecific && typeof userSpecific === 'object') {
        return userSpecific;
    }
    const globalV1 = safeGetLocal('ww_elearning_progress_v1', null);
    if (globalV1 && typeof globalV1 === 'object') {
        return globalV1;
    }
    return {};
}

function slaGebruikerElearningProgressOp(progress) {
    elearningProgress = progress || {};
    const uid = getHuidigeGebruikerId();
    localStorage.setItem('ww_elearning_progress_' + uid, JSON.stringify(elearningProgress));
    localStorage.setItem('ww_elearning_progress_v1', JSON.stringify(elearningProgress));
}

let elearningProgress = laadGebruikerElearningProgress();

// ==========================================
// E-LEARNING STANDAARD DATA & OPSLAG
// ==========================================
const defaultElearningCursussen = [
    {
        id: 101,
        titel: "Canva voor Onderwijs: Essentiële zaken voor leerkrachten",
        categorie: "Creatieve Tools",
        niveau: "Leerkrachten PO • Beginner",
        duur: "64 minuten",
        auteur: "Verwonderlab",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Canva_icon_2021.svg/600px-Canva_icon_2021.svg.png",
        videoUrl: "https://www.youtube.com/watch?v=kY3B11w_x9g",
        omschrijving: "Leer de essentiële Canva-tools kennen om boeiende lesmaterialen, lesplannen en activiteiten te creëren. Gebruik AI-gestuurde tools om tijd te besparen, de voortgang bij te houden en zinvolle feedback te geven.",
        keySkills: ["Leerlingenondersteuning", "Samenwerken in de klas", "Didactiek & lesontwerp", "Canva voor Onderwijs", "Klasbeheer", "Digitale werkbladen"],
        certificaatTitel: "Certified Legend • Canva Basiscursus Onderwijs",
        zichtbaar: true,
        lessen: [
            {
                id: "les_1",
                nummer: 1,
                icoon: "👋",
                titel: "Welkom bij de basisbenodigdheden voor leerkrachten",
                beschrijving: "Welkom bij de basiscursus voor leerkrachten. Deze cursus rust je uit met alle essentiële vaardigheden om boeiend en interactief onderwijs te verzorgen met Canva.",
                activiteiten: [
                    {
                        id: "act_101_1_1",
                        titel: "Welkom bij de basisbenodigdheden voor leerkrachten",
                        type: "video",
                        typeLabel: "Video",
                        duur: "4 min",
                        videoUrl: "https://www.youtube.com/watch?v=kY3B11w_x9g",
                        inhoudHtml: `
                            <h3>Welkom bij de officiële Wonderwijs Canva cursus!</h3>
                            <p>In deze introductievideo ontdek je hoe Canva voor Onderwijs gratis beschikbaar is voor alle Wonderwijs leerkrachten en hoe je binnen enkele minuten aan de slag kunt.</p>
                            <h4>Wat we in deze cursus gaan behandelen:</h4>
                            <ul>
                                <li>Navigatie en de opbouw van de Canva onderwijsomgeving</li>
                                <li>Het inrichten en beheren van jouw klaslokaal (Classroom)</li>
                                <li>Bestaande lesmaterialen en sjablonen aanpassen</li>
                                <li>Interactieve lessen geven en werk van leerlingen beoordelen</li>
                            </ul>
                            <div class="lesson-callout">
                                <strong>💡 Wonderwijs Tip:</strong> Iedere leerkracht binnen stichting Wonderwijs heeft automatisch recht op een premium Canva for Education licentie via het schoolaccount.
                            </div>
                        `
                    }
                ]
            },
            {
                id: "les_2",
                nummer: 2,
                icoon: "🪐",
                titel: "Navigeren op je Canva Education – Homepagina",
                beschrijving: "Maak kennis met de belangrijkste onderdelen van Canva Education en ontdek waar je je lessen, projecten, bronnen en tools voor het maken van content kunt vinden.",
                activiteiten: [
                    {
                        id: "act_101_2_1",
                        titel: "Navigeren op je Canva Education – Homepagina",
                        type: "guide",
                        typeLabel: "Gids",
                        duur: "4 min",
                        niveau: "Beginner",
                        ondertitel: "Maak kennis met de belangrijkste onderdelen van Canva Education en ontdek waar je je lessen, projecten, bronnen en tools voor het maken van content kunt vinden.",
                        leerdoelen: [
                            "Navigeren op de homepagina",
                            "Cursussen",
                            "projecten en hulpmiddelen vinden en een nieuw ontwerp starten"
                        ],
                        inhoudHtml: `
                            <p>Welkom op je Canva Education-homepage, het startpunt voor het vinden van lesmateriaal, het beheren van je klassen, het maken van lessen en activiteiten en het bekijken van het werk van je leerlingen.</p>
                            <p>Gebruik deze handleiding om de belangrijkste onderdelen van Canva Education te leren kennen en vol vertrouwen te beginnen met plannen, creëren en lesgeven vanuit één centrale plek.</p>

                            <h3>Log in bij Canva Education</h3>
                            <p>Log in met het account dat is gekoppeld aan je school of het Canva Education-team. Zo heb je toegang tot je lessen, lesmateriaal en functies die specifiek voor het onderwijs zijn ontwikkeld.</p>
                            <div class="canva-guide-img-container">
                                <img src="img/canva/canva_login.png" alt="Log in bij Canva Education" onclick="window.openImageLightbox(this.src, 'Log in bij Canva Education')" loading="lazy">
                                <div class="canva-guide-img-caption"><span>🔑</span> Inloggen met je Wonderwijs Microsoft-schoolaccount</div>
                            </div>

                            <h3>Starten vanaf de startpagina</h3>
                            <p>De startpagina biedt je verschillende handige manieren om te beginnen met ontwerpen.</p>
                            <p>Kies uit populaire lessjablonen om direct te starten, of kies <strong>Maken</strong> om meer formaten te verkennen.</p>
                            <p>Gebruik de zoekbalk om te zoeken naar een sjabloon, lesidee, vakgebied of digitaal hulpmiddel.</p>
                            <p>Klik altijd op <strong>Home</strong> wanneer je een nieuw project wilt starten of terug wilt naar het hoofdmenu.</p>
                            <div class="canva-guide-img-container">
                                <img src="img/canva/canva_homepage.png" alt="Starten vanaf de startpagina" onclick="window.openImageLightbox(this.src, 'Starten vanaf de startpagina')" loading="lazy">
                                <div class="canva-guide-img-caption"><span>🏠</span> Startpagina: 'What will you teach today?' zoekbalk en ontwerpcategorieën</div>
                            </div>

                            <h3>Toegang tot je klassen</h3>
                            <p>Schakel via het menu linksboven eenvoudig tussen je verschillende klassen of leerlinggroepen. Zo houd je opdrachten en projecten netjes gescheiden per groep.</p>

                            <h3>Je werk vinden in Projecten</h3>
                            <p>In <strong>Projecten</strong> vind en organiseer je alle inhoud die je hebt gemaakt of geüpload naar Canva.</p>
                            <p>Gebruik Projecten voor:</p>
                            <ul>
                                <li>Je recente ontwerpen</li>
                                <li>Ontwerpen die met jou zijn gedeeld door collega's</li>
                                <li>Geüploade afbeeldingen, video's en documenten</li>
                                <li>Klassen- en teamcontent</li>
                                <li>Mappen die je hebt aangemaakt</li>
                            </ul>
                            <div class="canva-guide-img-container">
                                <img src="img/canva/canva_projects.png" alt="Je werk vinden in Projecten" onclick="window.openImageLightbox(this.src, 'Je werk vinden in Projecten')" loading="lazy">
                                <div class="canva-guide-img-caption"><span>📁</span> Projecten: mappen, gedeelde documenten en recente ontwerpen</div>
                            </div>

                            <h3>Lesmaterialen en leermiddelen zoeken</h3>
                            <p>Doorzoek duizenden educatieve sjablonen die speciaal zijn ontworpen voor het basisonderwijs. Filter op groep, vak of thema.</p>

                            <h3>Meer leermiddelen en bronnen ontdekken</h3>
                            <p>Ontdek lespakketten, interactieve digibordlessen en multimediakits die gedeeld zijn door collega-leerkrachten.</p>

                            <h3>Je account beheren en hulp krijgen</h3>
                            <p>Beheer je schoolinstellingen, werk samen met collega's en bekijk instructievideo's wanneer je inspiratie nodig hebt.</p>
                        `
                    },
                    {
                        id: "act_101_2_2",
                        titel: "Canva Startpagina Videorondleiding",
                        type: "video",
                        typeLabel: "Video",
                        duur: "6 min",
                        videoUrl: "https://www.youtube.com/watch?v=sQC9zB_e23I",
                        inhoudHtml: `
                            <p>Bekijk in deze video een heldere demonstratie van alle knoppen en functies op de Canva Education startpagina.</p>
                            <div class="lesson-callout">
                                <strong>💡 Wonderwijs Aanrader:</strong> Maak direct een mapje aan voor je eigen jaargroep of bouw!
                            </div>
                        `
                    }
                ]
            },
            {
                id: "les_3",
                nummer: 3,
                icoon: "🧩",
                titel: "Je klaslokaal inrichten en beheren",
                beschrijving: "Maak en beheer klassen, nodig leerlingen uit en houd alle opdrachten en activiteiten op één overzichtelijke plek bij.",
                activiteiten: [
                    {
                        id: "act_101_3_1",
                        titel: "Je klaslokaal inrichten en beheren",
                        type: "guide",
                        typeLabel: "Gids",
                        duur: "8 min",
                        inhoudHtml: `
                            <h3>Jouw digitale klaslokaal inrichten</h3>
                            <p>In Canva Classroom kun je opdrachten klaarzetten voor leerlingen, samenwerkingsprojecten starten en in realtime meekijken terwijl leerlingen ontwerpen.</p>
                            <h4>1. Klas aanmaken</h4>
                            <p>Ga naar je accountinstellingen (rechtsboven bij je profiel) en klik op <strong>Facturering en teams</strong> of <strong>Klasbeheer</strong>. Klik op <em>Nieuwe klas maken</em>.</p>
                            <h4>2. Leerlingen uitnodigen</h4>
                            <p>Je kunt leerlingen uitnodigen via:</p>
                            <ul>
                                <li><strong>Unieke uitnodigingslink:</strong> Kopieer de link en zet deze in Microsoft Teams of de schoolsite.</li>
                                <li><strong>Klassencode:</strong> Leerlingen voeren op canva.com/join een 6-cijferige code in.</li>
                                <li><strong>Google Classroom / Microsoft School Data Sync:</strong> Direct met één klik alle leerlingen importeren.</li>
                            </ul>
                            <h4>3. Rechten instellen</h4>
                            <p>Zorg dat leerlingen ingesteld staan als <em>Leerling</em>. Hierdoor kunnen ze alleen ontwerpen binnen jouw klasomgeving en geen openbare links publiceren buiten de stichting.</p>
                        `
                    },
                    {
                        id: "act_101_3_2",
                        titel: "Handige Canva Tips: Een klas aanmaken",
                        type: "cheatsheet",
                        typeLabel: "Spiekbrief",
                        duur: "3 min",
                        inhoudHtml: `
                            <h3>Snelle Naslagkaart: Klasbeheer Do's &amp; Don'ts</h3>
                            <ul>
                                <li>✅ <strong>Wel doen:</strong> Maak voor ieder schooljaar een nieuwe klas aan (bijv. <em>Wonderwijs 2026 - Groep 6B</em>).</li>
                                <li>✅ <strong>Wel doen:</strong> Zet de sjabloonvergrendeling aan als je wilt dat leerlingen alleen tekst invullen en niet per ongeluk de kaders of layout verschuiven.</li>
                                <li>❌ <strong>Niet doen:</strong> Leerlingen met privé-e-mailadressen toevoegen. Gebruik altijd het officiële schoolaccount.</li>
                                <li>💡 <strong>Pro-tip:</strong> Gebruik de functie <em>Klassensjabloon publiceren</em>. Leerlingen krijgen dan automatisch een eigen kopie in hun dashboard zonder elkaars werk te overschrijven.</li>
                            </ul>
                        `
                    }
                ]
            },
            {
                id: "les_4",
                nummer: 4,
                icoon: "💡",
                titel: "Lesmateriaal zoeken, maken en aanpassen",
                beschrijving: "Ontdek hoe je bestaande lesbrieven en werkbladen vindt, aanpast aan jouw thema en hoogwaardig afdrukt.",
                activiteiten: [
                    {
                        id: "act_101_4_1",
                        titel: "Lessjablonen en werkbladen op maat maken",
                        type: "guide",
                        typeLabel: "Gids",
                        duur: "7 min",
                        inhoudHtml: `
                            <h3>Van standaard sjabloon naar jouw eigen lesdoel</h3>
                            <p>Canva heeft tienduizenden kant-en-klare educatieve templates: van tafelsommen en klokkijken tot geschiedenistijdlijnen en dagritmekaarten.</p>
                            <h4>Stappen voor snelle aanpassing:</h4>
                            <ol>
                                <li>Typ in de zoekbalk op de startpagina: <em>werkblad groep 4 spelling</em> of <em>mindmap geschiedenis</em>.</li>
                                <li>Filter aan de linkerkant op <strong>Taal: Nederlands</strong> en <strong>Onderwijsniveau</strong>.</li>
                                <li>Klik op <em>Dit sjabloon aanpassen</em>.</li>
                                <li>Vervang de voorbeeldwoorden met de woorden uit jouw huidige taalmethode (bijv. Staal of Taalactief).</li>
                                <li>Klik rechtsboven op <strong>Delen &gt; Downloaden &gt; PDF - Afdrukken</strong> voor een haarscherpe afdruk op de schoolprinter.</li>
                            </ol>
                        `
                    },
                    {
                        id: "act_101_4_2",
                        titel: "Bibliotheek van sjablonen & exporteeropties",
                        type: "cheatsheet",
                        typeLabel: "Spiekbrief",
                        duur: "4 min",
                        inhoudHtml: `
                            <h3>Beste exportinstellingen voor schoolgebruik</h3>
                            <ul>
                                <li>📄 <strong>PDF - Afdrukken (300 DPI):</strong> Voor werkbladen, toetsen en kleurplaten. Vink <em>Crop marks and bleed</em> aan voor professioneel drukwerk.</li>
                                <li>🖼️ <strong>PNG (Hoge kwaliteit):</strong> Voor afbeeldingen op het digibord of in de ouder-app (Social Schools/Parro).</li>
                                <li>📽️ <strong>MP4-video:</strong> Voor animaties of bewegende instructiefilmpjes met muziek.</li>
                            </ul>
                        `
                    }
                ]
            },
            {
                id: "les_5",
                nummer: 5,
                icoon: "👾",
                titel: "Lessen en interactieve opdrachten geven",
                beschrijving: "Presenteer je lessen direct in Canva of deel interactieve taken met je leerlingen op hun Chromebooks of iPads.",
                activiteiten: [
                    {
                        id: "act_101_5_1",
                        titel: "Live Presenteren & Interactieve Digibord Tools",
                        type: "video",
                        typeLabel: "Video",
                        duur: "5 min",
                        videoUrl: "https://www.youtube.com/watch?v=kY3B11w_x9g",
                        inhoudHtml: `
                            <h3>Interactief lesgeven vanaf het digibord</h3>
                            <p>Druk tijdens het presenteren op de volgende magische sneltoetsen op je toetsenbord om de klas te verrassen:</p>
                            <ul>
                                <li>Druk op <strong>C</strong> voor confetti 🎉</li>
                                <li>Druk op <strong>D</strong> voor een tromgeroffel 🥁</li>
                                <li>Druk op <strong>O</strong> voor zwevende zeepbellen 🫧</li>
                                <li>Druk op <strong>Q</strong> voor stilte (een zacht 'shhh' animatie) 🤫</li>
                                <li>Typ een cijfer (bijv. <strong>3</strong>) voor een automatische timer van 3 minuten! ⏱️</li>
                            </ul>
                        `
                    }
                ]
            },
            {
                id: "les_6",
                nummer: 6,
                icoon: "😊",
                titel: "Werk van leerlingen nakijken en feedback geven",
                beschrijving: "Beoordeel ingeleverd leerlingwerk en motiveer leerlingen met persoonlijke opmerkingen en compliment-stickers.",
                activiteiten: [
                    {
                        id: "act_101_6_1",
                        titel: "Feedback geven & leerlingwerk beoordelen",
                        type: "guide",
                        typeLabel: "Gids",
                        duur: "6 min",
                        inhoudHtml: `
                            <h3>Positieve en constructieve feedback in Canva</h3>
                            <p>Als leerlingen een opdracht inleveren in Canva Classroom, zie je in één oogopslag wie klaar is en wie nog bezig is.</p>
                            <h4>Feedback geven in 3 stappen:</h4>
                            <ol>
                                <li>Selecteer een element of tekst in het werk van de leerling.</li>
                                <li>Klik op het tekstwolk-icoontje (<em>Opmerking toevoegen</em>).</li>
                                <li>Typ je feedback en voeg eventueel een motiverende sticker toe uit de elementenbibliotheek (zoek op <em>Compliment sticker</em> of <em>Great job</em>).</li>
                            </ol>
                            <p>De leerling krijgt direct een notificatie en kan reageren of de verbetering doorvoeren!</p>
                        `
                    }
                ]
            },
            {
                id: "les_7",
                nummer: 7,
                icoon: "🎉",
                titel: "Gefeliciteerd met het afronden van Teacher Essentials!",
                beschrijving: "Je hebt alle modules met succes doorlopen. Behaal nu je officiële Wonderwijs certificaat.",
                activiteiten: [
                    {
                        id: "act_101_7_1",
                        titel: "Eindreflectie & Certificaat genereren",
                        type: "opdracht",
                        typeLabel: "Opdracht",
                        duur: "5 min",
                        inhoudHtml: `
                            <h3>Gefeliciteerd met het afronden van de cursus! 🎓</h3>
                            <p>Je beheerst nu alle basisvaardigheden van Canva voor Onderwijs. Vink onderstaande vaardigheden af die je hebt uitgeprobeerd:</p>
                            <ul>
                                <li>☑️ Ik heb ingelogd op Canva met mijn schoolaccount</li>
                                <li>☑️ Ik weet hoe ik mappen aanmaak en deel met collega's</li>
                                <li>☑️ Ik kan een bestaand werkbladsjabloon aanpassen en printen</li>
                                <li>☑️ Ik ken de magische sneltoetsen voor het digibord (zoals timers en confetti)</li>
                            </ul>
                            <div class="lesson-callout">
                                <strong>🏆 Klaar voor de klas:</strong> Klik rechtsboven op 'Les afronden' om je certificaat te claimen!
                            </div>
                        `
                    }
                ]
            }
        ]
    },
    {
        "id": 201,
        "titel": "Microsoft 365: Basiscursus (BK01 t/m BK40)",
        "categorie": "Microsoft 365",
        "niveau": "Leerlingen & Leerkrachten • Basis",
        "duur": "42 leskaarten",
        "auteur": "Verwonderlab",
        "thumbnail": "img/m365-basis.svg",
        "videoUrl": "",
        "omschrijving": "Complete stap-voor-stap leerlijn voor Microsoft 365 Basis: van inloggen en OneDrive tot Word, PowerPoint, Excel, Paint, veilig zoeken en het afsluitende examen.",
        "keySkills": [
            "OneDrive",
            "Word Online",
            "PowerPoint Online",
            "Excel Online",
            "Veilig zoeken",
            "Microsoft 365"
        ],
        "certificaatTitel": "Verwonderlab Certificaat • Microsoft 365 Basiscursus",
        "zichtbaar": true,
        "lessen": [
            {
                "id": "les_bk_1",
                "nummer": 1,
                "icoon": "🔑",
                "titel": "Inloggen & OneDrive",
                "beschrijving": "Leer inloggen bij Microsoft 365 en werken met bestanden en mappen in OneDrive.",
                "activiteiten": [
                    {
                        "id": "act_201_bk01",
                        "titel": "BK01 • Microsoft - Inloggen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK01 Microsoft - Inloggen.pdf"
                    },
                    {
                        "id": "act_201_bk02",
                        "titel": "BK02 • OneDrive - Starten vanuit OneDrive",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK02 OneDrive - Starten vanuit OneDrive.pdf"
                    },
                    {
                        "id": "act_201_bk03",
                        "titel": "BK03 • OneDrive - Werken met de OneDrive",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK03 OneDrive - Werken met de OneDrive.pdf"
                    },
                    {
                        "id": "act_201_bk03b",
                        "titel": "BK03b • OneDrive - Map delen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK03b OneDrive - Map delen.pdf"
                    }
                ]
            },
            {
                "id": "les_bk_2",
                "nummer": 2,
                "icoon": "📝",
                "titel": "Microsoft Word – De basis",
                "beschrijving": "Documenten openen, opslaan, typen, tekst bewerken en opmaken in Word Online.",
                "activiteiten": [
                    {
                        "id": "act_201_bk04",
                        "titel": "BK04 • Word - Openen en opslaan",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK04 Word - Openen en opslaan.pdf"
                    },
                    {
                        "id": "act_201_bk05",
                        "titel": "BK05 • Word - Typen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK05 Word - Typen.pdf"
                    },
                    {
                        "id": "act_201_bk06",
                        "titel": "BK06 • Word - Tekst verwijderen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK06 Word - Tekst verwijderen.pdf"
                    },
                    {
                        "id": "act_201_bk07",
                        "titel": "BK07 • Word - Vergroten en verkleinen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK07 Word - Vergroten en verkleinen.pdf"
                    },
                    {
                        "id": "act_201_bk08",
                        "titel": "BK08 • Word - Tekst opmaken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK08 Word - Tekst opmaken.pdf"
                    },
                    {
                        "id": "act_201_bk09",
                        "titel": "BK09 • Word - Een kopie maken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK09 Word - Een kopie maken.pdf"
                    }
                ]
            },
            {
                "id": "les_bk_3",
                "nummer": 3,
                "icoon": "🖼️",
                "titel": "Microsoft Word – Afbeeldingen & Tabellen",
                "beschrijving": "Voeg afbeeldingen, tabellen en speciale tekens toe aan je Word-document.",
                "activiteiten": [
                    {
                        "id": "act_201_bk10",
                        "titel": "BK10 • Word - Afbeelding invoegen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK10 Word - Afbeelding invoegen.pdf"
                    },
                    {
                        "id": "act_201_bk11",
                        "titel": "BK11 • Word - Afbeeldingen opmaken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK11 Word - Afbeeldingen opmaken.pdf"
                    },
                    {
                        "id": "act_201_bk12",
                        "titel": "BK12 • Word - Tabellen invoegen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK12 Word - Tabellen invoegen.pdf"
                    },
                    {
                        "id": "act_201_bk13",
                        "titel": "BK13 • Word - Tabellen opmaken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK13 Word - Tabellen opmaken.pdf"
                    },
                    {
                        "id": "act_201_bk14",
                        "titel": "BK14 • Word - Speciale tekens",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK14 Word - Speciale tekens.pdf"
                    }
                ]
            },
            {
                "id": "les_bk_4",
                "nummer": 4,
                "icoon": "📑",
                "titel": "Microsoft Word – Structuur & Opmaak",
                "beschrijving": "Knippen, plakken, opsommingen, uitlijning en paginanummers instellen.",
                "activiteiten": [
                    {
                        "id": "act_201_bk15",
                        "titel": "BK15 • Word - Knippen kopiëren plakken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK15 Word - Knippen kopiëren plakken.pdf"
                    },
                    {
                        "id": "act_201_bk16",
                        "titel": "BK16 • Word - Opsommingstekens en nummering",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK16 Word - Opsommingstekens en nummering.pdf"
                    },
                    {
                        "id": "act_201_bk17",
                        "titel": "BK17 • Word - Uitlijning en inspringen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK17 Word - Uitlijning en inspringen.pdf"
                    },
                    {
                        "id": "act_201_bk18",
                        "titel": "BK18 • Word - Ongedaan maken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK18 Word - Ongedaan maken.pdf"
                    },
                    {
                        "id": "act_201_bk19",
                        "titel": "BK19 • Word - Pagina_s en paginanummers",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK19 Word - Pagina_s en paginanummers.pdf"
                    }
                ]
            },
            {
                "id": "les_bk_5",
                "nummer": 5,
                "icoon": "📊",
                "titel": "Microsoft PowerPoint",
                "beschrijving": "Presentaties maken, opmaken, animaties en media toevoegen en presenteren.",
                "activiteiten": [
                    {
                        "id": "act_201_bk20",
                        "titel": "BK20 • PowerPoint - Openen en opslaan",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK20 PowerPoint - Openen en opslaan.pdf"
                    },
                    {
                        "id": "act_201_bk21",
                        "titel": "BK21 • PowerPoint - Aan de slag met de tekst",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK21 PowerPoint - Aan de slag met de tekst.pdf"
                    },
                    {
                        "id": "act_201_bk22",
                        "titel": "BK22 • PowerPoint - Tekst opmaken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK22 PowerPoint - Tekst opmaken.pdf"
                    },
                    {
                        "id": "act_201_bk23",
                        "titel": "BK23 • PowerPoint - Afbeeldingen invoegen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK23 PowerPoint - Afbeeldingen invoegen.pdf"
                    },
                    {
                        "id": "act_201_bk24",
                        "titel": "BK24 • PowerPoint - Animated Gifs",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK24 PowerPoint - Animated Gifs.pdf"
                    },
                    {
                        "id": "act_201_bk25",
                        "titel": "BK25 • PowerPoint - Video_s invoegen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK25 PowerPoint - Video_s invoegen.pdf"
                    },
                    {
                        "id": "act_201_bk26",
                        "titel": "BK26 • PowerPoint - Presenteren",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK26 PowerPoint - Presenteren.pdf"
                    },
                    {
                        "id": "act_201_bk27",
                        "titel": "BK27 • PowerPoint - Animaties toevoegen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK27 PowerPoint - Animaties toevoegen.pdf"
                    },
                    {
                        "id": "act_201_bk28",
                        "titel": "BK28 • PowerPoint - Achtergronden",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK28 PowerPoint - Achtergronden.pdf"
                    },
                    {
                        "id": "act_201_bk29",
                        "titel": "BK29 • PowerPoint - Thema_s en ontwerpen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK29 PowerPoint - Thema_s en ontwerpen.pdf"
                    }
                ]
            },
            {
                "id": "les_bk_6",
                "nummer": 6,
                "icoon": "📈",
                "titel": "Microsoft Excel",
                "beschrijving": "De basis van spreadsheets, rekenen met functies, grafieken en sorteren.",
                "activiteiten": [
                    {
                        "id": "act_201_bk30",
                        "titel": "BK30 • Excel - De basis",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK30 Excel - De basis.pdf"
                    },
                    {
                        "id": "act_201_bk31",
                        "titel": "BK31 • Excel - Rekenen en functies",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK31 Excel - Rekenen en functies.pdf"
                    },
                    {
                        "id": "act_201_bk32",
                        "titel": "BK32 • Excel - Diagrammen en grafieken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK32 Excel - Diagrammen en grafieken.pdf"
                    },
                    {
                        "id": "act_201_bk33",
                        "titel": "BK33 • Excel - Sorteren en filteren",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK33 Excel - Sorteren en filteren.pdf"
                    }
                ]
            },
            {
                "id": "les_bk_7",
                "nummer": 7,
                "icoon": "🌐",
                "titel": "Paint, Browser, Zoeken & Afdrukken",
                "beschrijving": "Online tekenen met Paint, veilig zoeken en websites bezoeken en afdrukken.",
                "activiteiten": [
                    {
                        "id": "act_201_bk34",
                        "titel": "BK34 • MS Paint - Online tekenen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK34 MS Paint - Online tekenen.pdf"
                    },
                    {
                        "id": "act_201_bk35",
                        "titel": "BK35 • Google Chrome - Websites bezoeken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK35 Google Chrome - Websites bezoeken.pdf"
                    },
                    {
                        "id": "act_201_bk35b",
                        "titel": "BK35b • Microsoft Edge - Websites bezoeken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK35b Microsoft Edge - Websites bezoeken.pdf"
                    },
                    {
                        "id": "act_201_bk36",
                        "titel": "BK36 • Google Chrome - Zoeken met Google",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK36 Google Chrome - Zoeken met Google.pdf"
                    },
                    {
                        "id": "act_201_bk37",
                        "titel": "BK37 • Google Zoekmachine - Afbeeldingen zoeken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK37 Google Zoekmachine - Afbeeldingen zoeken.pdf"
                    },
                    {
                        "id": "act_201_bk38",
                        "titel": "BK38 • Google Zoekmachine - Plaatsen zoeken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK38 Google Zoekmachine - Plaatsen zoeken.pdf"
                    },
                    {
                        "id": "act_201_bk39",
                        "titel": "BK39 • Microsoft - Afdrukken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK39 Microsoft - Afdrukken.pdf"
                    }
                ]
            },
            {
                "id": "les_bk_8",
                "nummer": 8,
                "icoon": "🏆",
                "titel": "Eindexamen & Leerlijnoverzicht",
                "beschrijving": "Sluit de Basiscursus af met het Microsoft 365 examen en bekijk het volledige overzicht.",
                "activiteiten": [
                    {
                        "id": "act_201_bk40",
                        "titel": "BK40 • Microsoft - EXAMEN",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - BK40 Microsoft - EXAMEN.pdf"
                    },
                    {
                        "id": "act_201_overzicht",
                        "titel": "Overzicht Leerlijn Microsoft 365",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "5 min",
                        "pdfUrl": "Microsoft leerlijn/Overzicht leerlijnen v2025-09.pdf"
                    }
                ]
            }
        ]
    },
    {
        "id": 202,
        "titel": "Microsoft 365: Pluscursus (PK01 t/m PK35)",
        "categorie": "Microsoft 365",
        "niveau": "Leerlingen & Leerkrachten • Verdieping",
        "duur": "35 leskaarten",
        "auteur": "Verwonderlab",
        "thumbnail": "img/m365-plus.svg",
        "videoUrl": "",
        "omschrijving": "Verdiepende leerlijn voor Microsoft 365 Plus: Microsoft Teams, quizzen maken met Forms, geavanceerde Word-vaardigheden, Outlook, sneltoetsen en video’s maken met Clipchamp.",
        "keySkills": [
            "Microsoft Teams",
            "Microsoft Forms",
            "Outlook",
            "Word Verdieping",
            "Clipchamp",
            "Sneltoetsen"
        ],
        "certificaatTitel": "Verwonderlab Certificaat • Microsoft 365 Pluscursus",
        "zichtbaar": true,
        "lessen": [
            {
                "id": "les_pk_1",
                "nummer": 1,
                "icoon": "💬",
                "titel": "Microsoft Teams",
                "beschrijving": "Samenwerken, berichten, bestanden, Class Notebook, opdrachten en online lessen.",
                "activiteiten": [
                    {
                        "id": "act_202_pk01",
                        "titel": "PK01 • Teams - De basis",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK01 Teams - De basis.pdf"
                    },
                    {
                        "id": "act_202_pk02",
                        "titel": "PK02 • Teams - Gesprekken en berichten",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK02 Teams - Gesprekken en berichten.pdf"
                    },
                    {
                        "id": "act_202_pk03",
                        "titel": "PK03 • Teams - Bestanden",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK03 Teams - Bestanden.pdf"
                    },
                    {
                        "id": "act_202_pk04",
                        "titel": "PK04 • Teams - Class Notebook",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK04 Teams - Class Notebook.pdf"
                    },
                    {
                        "id": "act_202_pk05",
                        "titel": "PK05 • Teams - Opdrachten en cijfers",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK05 Teams - Opdrachten en cijfers.pdf"
                    },
                    {
                        "id": "act_202_pk06",
                        "titel": "PK06 • Teams - Een online les",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK06 Teams - Een online les.pdf"
                    }
                ]
            },
            {
                "id": "les_pk_2",
                "nummer": 2,
                "icoon": "📋",
                "titel": "Microsoft Forms",
                "beschrijving": "Maak, ontwerp en deel interactieve quizzen en bekijk de resultaten.",
                "activiteiten": [
                    {
                        "id": "act_202_pk07",
                        "titel": "PK07 • Forms - Maak je eigen quiz",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK07 Forms - Maak je eigen quiz.pdf"
                    },
                    {
                        "id": "act_202_pk08",
                        "titel": "PK08 • Forms - Een quiz opmaken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK08 Forms - Een quiz opmaken.pdf"
                    },
                    {
                        "id": "act_202_pk09",
                        "titel": "PK09 • Forms - Een quiz uitdelen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK09 Forms - Een quiz uitdelen.pdf"
                    },
                    {
                        "id": "act_202_pk10",
                        "titel": "PK10 • Forms - De resultaten",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK10 Forms - De resultaten.pdf"
                    }
                ]
            },
            {
                "id": "les_pk_3",
                "nummer": 3,
                "icoon": "📘",
                "titel": "Microsoft Word – Verdieping",
                "beschrijving": "Werk professioneel met koppen, inhoudsopgave, kop-/voettekst, voetnoten en links.",
                "activiteiten": [
                    {
                        "id": "act_202_pk11",
                        "titel": "PK11 • Word - Koppen en kopstijlen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK11 Word - Koppen en kopstijlen.pdf"
                    },
                    {
                        "id": "act_202_pk12",
                        "titel": "PK12 • Word - Inhoudsopgave",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK12 Word - Inhoudsopgave.pdf"
                    },
                    {
                        "id": "act_202_pk13",
                        "titel": "PK13 • Word - Kop- en voettekst",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK13 Word - Kop- en voettekst.pdf"
                    },
                    {
                        "id": "act_202_pk14",
                        "titel": "PK14 • Word - Voetnoten en eindnoten",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK14 Word - Voetnoten en eindnoten.pdf"
                    },
                    {
                        "id": "act_202_pk15",
                        "titel": "PK15 • Word - Hyperlinks (koppelingen)",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK15 Word - Hyperlinks (koppelingen).pdf"
                    }
                ]
            },
            {
                "id": "les_pk_4",
                "nummer": 4,
                "icoon": "✉️",
                "titel": "Microsoft Outlook",
                "beschrijving": "E-mails beheren, versturen, bijlagen toevoegen en werken met de digitale agenda.",
                "activiteiten": [
                    {
                        "id": "act_202_pk16",
                        "titel": "PK16 • Outlook - De basis van Postvak IN",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK16 Outlook - De basis van Postvak IN.pdf"
                    },
                    {
                        "id": "act_202_pk17",
                        "titel": "PK17 • Outlook - Een e-mail versturen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK17 Outlook - Een e-mail versturen.pdf"
                    },
                    {
                        "id": "act_202_pk18",
                        "titel": "PK18 • Outlook - Beantwoorden, doorsturen en verwijderen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK18 Outlook - Beantwoorden, doorsturen en verwijderen.pdf"
                    },
                    {
                        "id": "act_202_pk19",
                        "titel": "PK19 • Outlook - Bijlagen toevoegen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK19 Outlook - Bijlagen toevoegen.pdf"
                    },
                    {
                        "id": "act_202_pk20",
                        "titel": "PK20 • Outlook - Jouw digitale agenda",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK20 Outlook - Jouw digitale agenda.pdf"
                    }
                ]
            },
            {
                "id": "les_pk_5",
                "nummer": 5,
                "icoon": "✍️",
                "titel": "Microsoft Word – Extra mogelijkheden",
                "beschrijving": "Sjablonen, afdrukstand, tekeningen, spraakgestuurd typen, spelling en opmerkingen.",
                "activiteiten": [
                    {
                        "id": "act_202_pk21",
                        "titel": "PK21 • Microsoft Word - Werken met sjablonen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK21 Microsoft Word - Werken met sjablonen.pdf"
                    },
                    {
                        "id": "act_202_pk22",
                        "titel": "PK22 • Microsoft Word - Afdrukstand",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK22 Microsoft Word - Afdrukstand.pdf"
                    },
                    {
                        "id": "act_202_pk23",
                        "titel": "PK23 • Microsoft Word - Tekeningen invoegen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK23 Microsoft Word - Tekeningen invoegen.pdf"
                    },
                    {
                        "id": "act_202_pk24",
                        "titel": "PK24 • Microsoft Word - Spraakgestuurd typen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK24 Microsoft Word - Spraakgestuurd typen.pdf"
                    },
                    {
                        "id": "act_202_pk25",
                        "titel": "PK25 • Microsoft Word - Spellingscontrole",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK25 Microsoft Word - Spellingscontrole.pdf"
                    },
                    {
                        "id": "act_202_pk26",
                        "titel": "PK26 • Microsoft Word - Opmerkingen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK26 Microsoft Word - Opmerkingen.pdf"
                    }
                ]
            },
            {
                "id": "les_pk_6",
                "nummer": 6,
                "icoon": "⚡",
                "titel": "Slimmer werken in Microsoft 365",
                "beschrijving": "Versiegeschiedenis, Help-functie, handige sneltoetsen en de kennisquiz.",
                "activiteiten": [
                    {
                        "id": "act_202_pk27",
                        "titel": "PK27 • Microsoft 365 - Versiegeschiedenis",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK27 Microsoft 365 - Versiegeschiedenis.pdf"
                    },
                    {
                        "id": "act_202_pk28",
                        "titel": "PK28 • Microsoft 365 - Hulp van Help",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK28 Microsoft 365 - Hulp van Help.pdf"
                    },
                    {
                        "id": "act_202_pk29",
                        "titel": "PK29 • Microsoft 365 - Sneller werken met sneltoetsen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK29 Microsoft 365 - Sneller werken met sneltoetsen.pdf"
                    },
                    {
                        "id": "act_202_pk30",
                        "titel": "PK30 • Microsoft 365 - Kennisquiz",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK30 Microsoft 365 - Kennisquiz.pdf"
                    }
                ]
            },
            {
                "id": "les_pk_7",
                "nummer": 7,
                "icoon": "🎬",
                "titel": "Microsoft Clipchamp",
                "beschrijving": "Video’s en schermopnames maken, bewerken, overgangen en objecten toevoegen.",
                "activiteiten": [
                    {
                        "id": "act_202_pk31",
                        "titel": "PK31 • Microsoft Clipchamp - Videos opnemen en opslaan",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK31 Microsoft Clipchamp - Videos opnemen en opslaan.pdf"
                    },
                    {
                        "id": "act_202_pk32",
                        "titel": "PK32 • Microsoft Clipchamp - Schermopnames maken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK32 Microsoft Clipchamp - Schermopnames maken.pdf"
                    },
                    {
                        "id": "act_202_pk33",
                        "titel": "PK33 • Microsoft Clipchamp - Videos bewerken",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK33 Microsoft Clipchamp - Videos bewerken.pdf"
                    },
                    {
                        "id": "act_202_pk34",
                        "titel": "PK34 • Microsoft Clipchamp - Overgangen en animaties",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK34 Microsoft Clipchamp - Overgangen en animaties.pdf"
                    },
                    {
                        "id": "act_202_pk35",
                        "titel": "PK35 • Microsoft Clipchamp - Objecten toevoegen",
                        "type": "pdf",
                        "typeLabel": "Leskaart (PDF)",
                        "duur": "10 min",
                        "pdfUrl": "Microsoft leerlijn/Microsoft 365 - PK35 Microsoft Clipchamp - Objecten toevoegen.pdf"
                    }
                ]
            }
        ]
    }
];

let rawVerwijderdeElearning = safeGetLocal('ww_verwijderde_elearning_v1', []);
let verwijderdeElearning = (Array.isArray(rawVerwijderdeElearning) ? rawVerwijderdeElearning : [])
    .map(s => String(s).trim());

if (!verwijderdeElearning.includes("102")) {
    verwijderdeElearning.push("102");
    localStorage.setItem('ww_verwijderde_elearning_v1', JSON.stringify(verwijderdeElearning));
}

let elearningCursussen = safeGetLocal('ww_elearning_v1', defaultElearningCursussen);
elearningCursussen = (Array.isArray(elearningCursussen) ? elearningCursussen : defaultElearningCursussen)
    .filter(c => c && !verwijderdeElearning.includes(String(c.id)) && String(c.id) !== '102');

// Verwijder eventuele achtergebleven dummy 102
elearningCursussen = elearningCursussen.filter(c => {
    if (!c) return false;
    if (String(c.id) === '102') return false;
    if (c.titel === "Canva voor onderwijs: Hoe begin je met creëren met Canva?" && (!c.lessen || c.lessen.length === 0) && c.omschrijving === "Ontdek stap voor stap hoe je begint met creëren in Canva voor Onderwijs.") return false;
    return true;
});

if (!elearningCursussen || elearningCursussen.length === 0) {
    elearningCursussen = defaultElearningCursussen.filter(c => !verwijderdeElearning.includes(String(c.id)));
}

// Zorg dat oude gecachte titels en thumbnails direct worden genormaliseerd naar de actuele naam zodat er geen 'plop' ontstaat
elearningCursussen.forEach(c => {
    if (c && (String(c.id) === '101' || c.titel === "Canva voor Onderwijs: De Basiscursus")) {
        c.titel = "Canva voor Onderwijs: Essentiële zaken voor leerkrachten";
        c.duur = "64 minuten";
        c.auteur = "Verwonderlab";
        c.niveau = "Leerkrachten PO • Beginner";
        c.thumbnail = "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Canva_icon_2021.svg/600px-Canva_icon_2021.svg.png";
    }
    if (c && c.zichtbaar === undefined) {
        c.zichtbaar = true;
    }
    if (c && (!c.lessen || !Array.isArray(c.lessen) || c.lessen.length === 0)) {
        const defaultMatch = defaultElearningCursussen.find(d => String(d.id) === String(c.id));
        if (defaultMatch && Array.isArray(defaultMatch.lessen)) {
            c.lessen = JSON.parse(JSON.stringify(defaultMatch.lessen));
        }
    }
});

// Voeg Microsoft 365 cursussen (201 en 202) automatisch toe als ze nog niet in de lokale cache staan en niet verwijderd zijn
[201, 202].forEach(mId => {
    if (!verwijderdeElearning.includes(String(mId)) && !elearningCursussen.some(c => String(c.id) === String(mId))) {
        const defCourse = defaultElearningCursussen.find(d => String(d.id) === String(mId));
        if (defCourse) elearningCursussen.push(JSON.parse(JSON.stringify(defCourse)));
    }
});

try {
    localStorage.setItem('ww_elearning_v1', JSON.stringify(elearningCursussen));
} catch(e) {}
const standaardLesideeen = [

    {
        "id": 1,
        "titel": "Dansende Robots: De Wonderwijs Robot Dance Battle",
        "kistNaam": "Dash & Dot Robot",
        "bouw": "Groep 3-5 (Onder- & Middenbouw)",
        "categorie": "Programmeren",
        "afbeelding": "img/les_dansende_robot.jpg",
        "beschrijving": "Leerlingen programmeren Dash tot een swingende dansrobot met choreografieën, loops (herhalingen), lichteffecten en ritmische bewegingen.",
        "link": "",
        "lesbrief": {
            "tijd": "60 minuten",
            "tijdsopbouw": {
                "voorbereiding": "10 min",
                "inleiding": "15 min",
                "kern": "30 min",
                "afsluiting": "15 min"
            },
            "organisatie": "Tweetallen of drietallen met 1 tablet en 1 Dash robot",
            "dgDoelen": {
                "domein": "Domein 2: Ontwerpen & Maken — Kerndoel 23b Programmeren & Algoritmisch Denken",
                "kerndoelenWonderwijs": [
                    "Kerndoel 23b: Sequenties ontwerpen, loops (herhalingen) toepassen en systematisch debuggen.",
                    "Kerndoel 22a: Draadloze Bluetooth-koppeling en bediening van robotsystemen.",
                    "Kerndoel 24b: Creatieve expressie en effectieve samenwerking in teams."
                ],
                "leerlingDoelen": "De leerling kan: 1. Een opeenvolgende choreografie (algoritme) ontwerpen in blokcode. 2. Een herhaallus (loop) gebruiken om danspassen ritmisch te herhalen. 3. Systematisch een bug in de code opsporen en verbeteren als de robot uit de pas loopt."
            },
            "kistMateriaal": "Dash robots, laadkabels, oranje accessoires (oren/staartjes), optioneel xylofoon of balwerper",
            "klasMateriaal": "Tablets/iPads met de gratis app 'Wonder' of 'Blockly', schilderstape voor dansvlakken (1.5 x 1.5 m), muziekbox voor achtergrondmuziek",
            "voorbereiding": "Laad de Dash robots vooraf volledig op. Installeer de app 'Blockly for Dash & Dot' op de tablets en plak 4 of 5 afgebakende 'dansvloertjes' met schilderstape op de grond.",
            "inleiding": "Zet een vrolijk dansnummer op. Laat de demonstratie-Dash robot één korte dansmove doen met knipperende ooglampjes. Vraag aan de klas: 'Wie vertelt deze robot hoe hij moet bewegen? Kan hij zelf naar de muziek luisteren?' Leg uit dat robots geen eigen hersenen hebben: wij mensen schrijven de exacte instructies (een algoritme). Demonstreer op het digibord hoe je een voorwaartse beweging, een draai van 360° en een lichteffect koppelt.",
            "kern": "1. <strong>De Dance Challenge:</strong> Ontwerp een originele dansroutine van minimaal 30 seconden op het ritme van de muziek.<br>2. <strong>Rollenverdeling:</strong> De Choreograaf (bedenkt de passen op papier), de Programmeur (sleept de blokken in Blockly) en de Tester (plaatst Dash op de dansvloer).<br>3. <strong>Efficiëntie met Loops:</strong> Leerlingen ontdekken de 'Herhaal / Loop' functie: in plaats van 8x dezelfde stap los onder elkaar te zetten, gebruiken ze een herhaallus van 8x.<br>4. <strong>Licht & Sound:</strong> Programmeer de wielen-LEDs en voeg grappige robotgeluiden toe op de beat.<br>5. <strong>Testen & Debuggen:</strong> Rijdt Dash van de dansvloer af of stopt hij te vroeg? Meet de afstanden en pas de timingsfactor in de code aan.",
            "afsluiting": "<strong>De Wonderwijs Robot Dance Battle!</strong> Ieder team toont hun choreografie op de klassikale dansvloer. Reflectievragen: Waarom is een herhaallus (loop) handiger dan 20 losse blokken? Welke bug kwamen jullie tegen en hoe hebben jullie die samen opgelost?",
            "differentiatie": {
                "uitdaging": "<strong>Steropdracht:</strong> Laat Dash reageren op de omgeving! Programmeer de ingebouwde afstandssensor zodat Dash een pirouette maakt zodra er een hand voor zijn oog beweegt.",
                "ondersteuning": "<strong>Ondersteuning:</strong> Laat leerlingen eerst fysieke pijlenkaarten (vooruit, links, rechts, draai) op de grond neerleggen voordat ze de app openen."
            }
        }
    },
    {
        "id": 2,
        "titel": "Bee-Bot: Schattenjacht & Kaartlezen op de Boerderij",
        "kistNaam": "Bee-Bot",
        "bouw": "Groep 1-2 (Onderbouw)",
        "categorie": "Programmeren",
        "afbeelding": "img/les_beebot_schat.jpg",
        "beschrijving": "Kleuters navigeren een vrolijk robotbijtje over een boerderij-avonturenmat. Spelenderwijs leren ze stappenplannen maken, tellen en ruimtelijke begrippen toepassen.",
        "link": "",
        "lesbrief": {
            "tijd": "45 minuten",
            "tijdsopbouw": {
                "voorbereiding": "5 min",
                "inleiding": "10 min",
                "kern": "25 min",
                "afsluiting": "10 min"
            },
            "organisatie": "Groepjes van 3 à 4 kleuters rondom een vloermat",
            "dgDoelen": {
                "domein": "Domein 2: Ontwerpen & Maken — Kerndoel 23b Programmeren",
                "kerndoelenWonderwijs": [
                    "Kerndoel 23b: Ontdekken dat je een robot aanstuurt met specifieke instructies; stappen in volgorde zetten; fouten herstellen.",
                    "Kerndoel 22a: Eenvoudige bediening van hardwareknoppen (vooruit, achteruit, draai, GO, wissen).",
                    "Kerndoel 22c: Pictogrammen en symbolen koppelen aan fysieke acties."
                ],
                "leerlingDoelen": "De leerling kan: 1. Een eenvoudig stappenplan bedenken van punt A naar B. 2. Ruimtelijke begrippen (vooruit, links, rechts, achteruit) toepassen. 3. Begrijpen dat de robot eerst gewist moet worden ('X') voor een nieuwe route."
            },
            "kistMateriaal": "Bee-Bot robots, laadstation, boerderij vloermatten, richtingskaartjes (oranje pijlen)",
            "klasMateriaal": "Houten blokken (als hekjes/obstakels), fiches of kaartjes met de schat",
            "voorbereiding": "Zorg dat de Bee-Bots zijn opgeladen en leg de matten vlak op de vloer of op aaneengeschoven tafels.",
            "inleiding": "Verzamel de kleuters in de kring. Introduceer Bee-Bot: 'Dit is Bee-Bot, ons robotbijtje! Bee-Bot heeft geen eigen ogen om te zien waar de honing is. Wij zijn de baas van zijn hersenen!' Laat een kind zelf 'robot' spelen: de leerkracht geeft commando's (stap vooruit, draai een kwartslag). Laat vervolgens op de Bee-Bot zien hoe je 2 stappen vooruit programmeert en op GO drukt.",
            "kern": "1. <strong>De Schat & Het Obstakel:</strong> Leg een schatkaartje op een vakje (bijv. bij de schuur) en een modderpoel (blokje) op een tussenliggend vakje.<br>2. <strong>Fysiek Algoritme:</strong> De kleuters leggen éérst de fysieke richtingpijlen neer op de vloer naast de mat.<br>3. <strong>Tellen & Redeneren:</strong> Ze tellen hardop het aantal stappen (bijv. '2 vooruit, 1 draai naar rechts, 1 vooruit').<br>4. <strong>Invoeren & Starten:</strong> Eén kind voert de code in op de knoppen van Bee-Bot en drukt op de groene GO-knop.<br>5. <strong>Debuggen:</strong> Loopt het bijtje tegen het hek? Samen analyseren waar het misging, op het kruisje ('X') drukken en de code corrigeren!",
            "afsluiting": "Kringgesprek: Waarom moeten we altijd eerst op de 'X' (wissen) drukken voordat we een nieuwe route maken? Wat gebeurt er als je die vergeet? (Uitleg van computergeheugen).",
            "differentiatie": {
                "uitdaging": "<strong>Steropdracht:</strong> Laat kleuters voor een ander groepje een geheime route programmeren: waar komt Bee-Bot uit als je alleen de pijltjes ziet?",
                "ondersteuning": "<strong>Ondersteuning:</strong> Gebruik een klein pionnetje of speelfiguur om de route stap-voor-stap mee te lopen over de mat."
            }
        }
    },
    {
        "id": 3,
        "titel": "Green Screen: Live Schooljournaal & Weerbericht",
        "kistNaam": "Green Screen Studio",
        "bouw": "Groep 5-8 (Bovenbouw)",
        "categorie": "Mediawijsheid",
        "afbeelding": "img/les_greenscreen_journaal.jpg",
        "beschrijving": "Tover het klaslokaal om tot een professionele televisiestudio. Leerlingen schrijven scripts, presenteren voor een groen scherm en ontdekken hoe media de werkelijkheid manipuleren.",
        "link": "",
        "lesbrief": {
            "tijd": "75 minuten",
            "tijdsopbouw": {
                "voorbereiding": "10 min",
                "inleiding": "15 min",
                "kern": "35 min",
                "afsluiting": "15 min"
            },
            "organisatie": "Studioteams van 4: Presentator, Cameraman, Regisseur/Script, Geluid/Props",
            "dgDoelen": {
                "domein": "Domein 1: Praktische Kennis — Kerndoel 22b Digitale Media & Informatie",
                "kerndoelenWonderwijs": [
                    "Kerndoel 22b: Begrijpen hoe media worden geproduceerd, hoe framing werkt en dat beeldmateriaal digitaal gemanipuleerd kan worden.",
                    "Kerndoel 23a: Een multimediaproduct (video-uitzending) opnemen en monteren met chroma-key technologie.",
                    "Kerndoel 24b: Respectvol samenwerken in een mediateam en presentatievaardigheden ontwikkelen."
                ],
                "leerlingDoelen": "De leerling kan: 1. Uitleggen hoe een groen scherm (chroma-keying) werkt. 2. Een beknopt videoscript schrijven en presenteren voor de camera. 3. Kritisch reflecteren op beeldbewerking en nepnieuws in moderne media."
            },
            "kistMateriaal": "Groot groen scherm (achterwand met statief), iPad-statief met klem, externe microfoon met lange kabel, studiolampen",
            "klasMateriaal": "iPads met Green Screen by Do Ink app (of CapCut/iMovie), verkleedkleren of props (microfoon, paraplu, weerkaarten)",
            "voorbereiding": "Span het groene doek kreukvrij op tegen een egale muur en zorg voor gelijkmatige verlichting zonder harde slagschaduwen.",
            "inleiding": "Toon een kort fragment van het echte Jeugdjournaal of een spectaculaire Hollywoodfilm. Toon daarna de 'behind the scenes' beelden met een groen scherm. Vraag: 'Waarom gebruiken televisiemakers een groen scherm en geen wit scherm?' (Uitleg over chroma-keying en het grote kleurcontrast met menselijke huidtinten).",
            "kern": "1. <strong>Thema Kiezen:</strong> Teams kiezen een format: Het Wonderwijs Weerbericht van het jaar 2050 of Live verslaggeving vanaf een vulkaanuitbarsting.<br>2. <strong>Draaiboek Schrijven:</strong> De Regisseur en Presentator schrijven een strak draaiboek van max. 60 seconden met openingszin, kernfeit en afkondiging.<br>3. <strong>Achtergrond Selecteren:</strong> De Cameraman zoekt in de beeldbank naar een geschikte achtergrondvideo of foto (bijv. onweer, tornado, zon).<br>4. <strong>Kledingcheck:</strong> Absoluut géén groene kleding aan, anders verdwijnt je lichaam in de weerskaart!<br>5. <strong>Opname:</strong> Live opnemen in de Green Screen app en direct terugkijken hoe de achtergrond synchroon samensmelt.",
            "afsluiting": "Klassikale bioscoopvertoning op het digibord! Reflectievragen: Hoe betrouwbaar zijn filmpjes die je ziet op TikTok of Instagram? Kun je alles geloven wat er levensecht uitziet? (Koppeling naar deepfakes en AI-beeldmanipulatie).",
            "differentiatie": {
                "uitdaging": "<strong>Steropdracht:</strong> Voeg 'Picture-in-Picture' toe: een verslaggever in de studio die live schakelt naar een verslaggever ter plaatse in een klein kader.",
                "ondersteuning": "<strong>Ondersteuning:</strong> Geef een invul-scriptblad met kant-en-klare zinnen en vaste rollen."
            }
        }
    },
    {
        "id": 4,
        "titel": "Makey Makey: Het Zingende Fruit & Menselijke Stroomkringen",
        "kistNaam": "Makey Makey",
        "bouw": "Groep 4-6 (Middenbouw)",
        "categorie": "Creatief",
        "afbeelding": "img/les_makeymakey_piano.jpg",
        "beschrijving": "Verander bananen, appels en je eigen klasgenoten in een interactief pianotoetsenbord! Leerlingen ontdekken geleiding, gesloten stroomkringen en computertoetsenbord-emulatie.",
        "link": "",
        "lesbrief": {
            "tijd": "60 minuten",
            "tijdsopbouw": {
                "voorbereiding": "10 min",
                "inleiding": "15 min",
                "kern": "25 min",
                "afsluiting": "10 min"
            },
            "organisatie": "Tweetallen of viertallen per Makey Makey kit en laptop/Chromebook",
            "dgDoelen": {
                "domein": "Domein 1: Praktische Kennis — Kerndoel 22a Digitale Systemen",
                "kerndoelenWonderwijs": [
                    "Kerndoel 22a: Begrijpen hoe invoerapparaten (toetsenbord/muis) signalen naar een computer sturen via fysieke stroomkringen.",
                    "Kerndoel 23a: Fysieke voorwerpen uit de leefwereld transformeren tot interactieve technologie.",
                    "Kerndoel 23b: Gebeurtenisgestuurd programmeren (Event-driven: 'Wanneer toets X ingedrukt -> speel toon Y')."
                ],
                "leerlingDoelen": "De leerling kan: 1. Het verschil uitleggen tussen geleiders en isolatoren. 2. Een gesloten elektrische stroomkring maken met aarding (Earth). 3. Fysieke voorwerpen koppelen aan digitale interacties in een computerprogramma."
            },
            "kistMateriaal": "Makey Makey printplaten, rode USB-kabels, krokodillenklemmen, aardingsdraad",
            "klasMateriaal": "Laptops/Chromebooks met internet (Makey Makey piano of Scratch), vers fruit (bananen, appels, mandarijnen), potloodtekeningen (grafiet), aluminiumfolie",
            "voorbereiding": "Open op de computers de officiële Makey Makey Piano webapp (makeymakey.com/piano) of een Scratch pianoproject.",
            "inleiding": "Sluit stiekem een Makey Makey aan op een banaan en houd zelf de aardedraad vast. Raak de banaan aan: er klinkt een pianotoon! Vraag de klas: 'Hoe kan een banaan piano spelen?' Leg het principe van een gesloten elektrische stroomkring en aarding (Earth) uit op kindniveau.",
            "kern": "1. <strong>Geleidingsonderzoek:</strong> Test welke voorwerpen stroom geleiden: een liniaal? Een gum? Een appel? Een hand van een klasgenoot?<br>2. <strong>Klemmen Bevestigen:</strong> Koppel de krokodillenklemmen aan de pijltjestoetsen en spatiebalk op het Makey Makey bordje.<br>3. <strong>Het Fruitorgel:</strong> Prik de klemmen in 4 verschillende stukken fruit.<br>4. <strong>De Aardingskabel:</strong> Eén leerling houdt de aardingskabel (Earth) vast. Zodra hij of zij een banaan aanraakt, sluit de stroomkring en weerklinkt de muziek!<br>5. <strong>Muziekstuk Oefenen:</strong> Oefen samen een herkenbaar liedje (bijv. 'Kortjakje' of 'Vader Jacob') op het fruit.",
            "afsluiting": "Klassikaal fruitconcert! Reflectievragen: Waarom geleidt een banaan wel stroom en hout niet? Hoe gebruikt het touchscreen op een iPad ditzelfde principe van elektrische geleiding van je vinger?",
            "differentiatie": {
                "uitdaging": "<strong>Steropdracht:</strong> Maak een 'High Five Piano' waarbij twee leerlingen elkaar een high five geven om een toon te laten klinken.",
                "ondersteuning": "<strong>Ondersteuning:</strong> Gebruik eerst grote stroken aluminiumfolie die eenvoudig met klemmen vast te zetten zijn."
            }
        }
    },
    {
        "id": 5,
        "titel": "Micro:bit: Slimme Stappenteller & Gezonde School Challenge",
        "kistNaam": "Micro:bit",
        "bouw": "Groep 6-8 (Bovenbouw)",
        "categorie": "Programmeren",
        "afbeelding": "img/les_microbit_stappen.jpg",
        "beschrijving": "Ontwerp en programmeer een draagbare stappenteller (wearable technology). Leerlingen gebruiken de ingebouwde versnellingsmeter, variabelen en logische voorwaarden.",
        "link": "",
        "lesbrief": {
            "tijd": "70 minuten",
            "tijdsopbouw": {
                "voorbereiding": "10 min",
                "inleiding": "15 min",
                "kern": "30 min",
                "afsluiting": "15 min"
            },
            "organisatie": "Duo's per Micro:bit en computer/Chromebook",
            "dgDoelen": {
                "domein": "Domein 2: Ontwerpen & Maken — Kerndoel 23b Programmeren",
                "kerndoelenWonderwijs": [
                    "Kerndoel 23b: Werken met variabelen ('stappen = stappen + 1'), logische voorwaarden en sensorsignalen.",
                    "Kerndoel 22c: Data verzamelen, opslaan in het chipgeheugen en visualiseren op een LED matrix.",
                    "Kerndoel 24c: De invloed van wearables en sensortechnologie op gezondheid en maatschappij analyseren."
                ],
                "leerlingDoelen": "De leerling kan: 1. Een variabele aanmaken en ophogen met 1 bij een sensor-actie. 2. Code flashen naar een losse microprocessor. 3. Onderzoeken hoe accuraat digitale metingen zijn en data interpreteren."
            },
            "kistMateriaal": "Micro:bit V2 bordjes, batterijhouders met 2x AAA batterijen, micro-USB kabels, elastische polsbandjes",
            "klasMateriaal": "Laptops met toegang tot makecode.microbit.org, schaar, tape, papier om een horlogekastje te knutselen",
            "voorbereiding": "Zorg dat de batterijen vol zijn en test vooraf of de browser WebUSB ondersteunt voor direct downloaden.",
            "inleiding": "Vraag de klas: 'Wie heeft er thuis een smartwatch of stappenteller? Hoe weet zo'n apparaatje het verschil tussen een stap en een armzwaai?' Introduceer de ingebouwde 3D-versnellingsmeter (accelerometer) op het Micro:bit bordje.",
            "kern": "1. <strong>Variabele Maken:</strong> Open Microsoft MakeCode en maak een variabele aan genaamd 'Stappen'.<br>2. <strong>Opstartwaarde:</strong> Programmeer: 'Bij opstarten -> stel Stappen in op 0'.<br>3. <strong>Schud-Sensor:</strong> Voeg het input-blok toe: 'Wanneer geschud -> verander Stappen met 1' en 'Toon getal Stappen'.<br>4. <strong>Flashen:</strong> Download het .hex bestand naar de Micro:bit en koppel de batterijhouder aan.<br>5. <strong>Polsbandje:</strong> Bevestig de Micro:bit om je pols of enkel met het elastische bandje.<br>6. <strong>Schoolplein-Test:</strong> Ren 50 stappen over het schoolplein. Geeft de teller precies 50 aan? Pas indien nodig de gevoeligheid aan in de code.",
            "afsluiting": "Vergelijk de scores van de teams. Reflectievragen: Waarom meet een sensor soms een valse stap? Hoe filteren slimme algoritmes in echte smartwatches dit weg?",
            "differentiatie": {
                "uitdaging": "<strong>Steropdracht:</strong> Programmeer een feestelijk overwinningsmuziekje via de ingebouwde speaker zodra de teller 100 stappen bereikt.",
                "ondersteuning": "<strong>Ondersteuning:</strong> Toon het complete blokkenschema als voorbeeld op het digibord."
            }
        }
    },
    {
        "id": 6,
        "titel": "LEGO Spike Essential: De Slimme Kermis & Veilig Reuzenrad",
        "kistNaam": "LEGO Spike Essential",
        "bouw": "Groep 3-5 (Middenbouw)",
        "categorie": "Techniek & Bouwen",
        "afbeelding": "img/les_legospike_kermis.jpg",
        "beschrijving": "Bouw met tandwielen en assen een spectaculair reuzenrad en programmeer motoren en kleurensensoren om de attractie volautomatisch en veilig te laten draaien.",
        "link": "",
        "lesbrief": {
            "tijd": "75 minuten",
            "tijdsopbouw": {
                "voorbereiding": "10 min",
                "inleiding": "15 min",
                "kern": "35 min",
                "afsluiting": "15 min"
            },
            "organisatie": "Duo's per LEGO Spike Essential koffer en iPad",
            "dgDoelen": {
                "domein": "Domein 2: Ontwerpen & Maken — Kerndoel 23a Creëren met Technologie & 23b Programmeren",
                "kerndoelenWonderwijs": [
                    "Kerndoel 23a: Fysieke constructies (mechanica, tandwieloverbrenging) ontwerpen en combineren met digitale motoren.",
                    "Kerndoel 23b: Motoren aansturen met blokcode en sensoren gebruiken voor voorwaardelijke acties (stop bij rood, start bij groen).",
                    "Kerndoel 22a: De samenwerking tussen invoer (sensor), verwerking (hub) en uitvoer (motor) begrijpen."
                ],
                "leerlingDoelen": "De leerling kan: 1. Een draaiende constructie bouwen met tandwielen. 2. Een motor programmeren op snelheid, richting en tijd. 3. Een kleurensensor inzetten als interactieve start/stop-knop."
            },
            "kistMateriaal": "LEGO Spike Essential sets (hub, kleine motor, kleursensor, bouwstenen, minifiguren)",
            "klasMateriaal": "Tablets met de LEGO Education SPIKE app geïnstalleerd",
            "voorbereiding": "Zorg dat de Spike hubs zijn opgeladen via de USB-kabel en leg de sorteertrays overzichtelijk klaar.",
            "inleiding": "Toon een filmpje van een reuzenrad in een pretpark. Vraag: 'Hoe weet de machinist wanneer het rad moet stoppen zodat mensen veilig kunnen in- en uitstappen? Doet hij alles met de hand, of helpen sensoren?' Demonstreer hoe de kleursensor van LEGO reageert op een rode en groene tegel.",
            "kern": "1. <strong>Bouwfase:</strong> Volg het model 'Reuzenrad' in de SPIKE app en bouw het stevige onderstel met tandwieloverbrenging.<br>2. <strong>Koppelen:</strong> Verbind de hub via Bluetooth met de tablet.<br>3. <strong>Motor Aansturen:</strong> Programmeer de motor: 'Start motor op snelheid 30, wacht 4 seconden, stop motor'.<br>4. <strong>Veiligheidssensor Toevoegen:</strong> Voeg de kleurensensor toe als noodknop: 'Als sensor = Rood, zet motor DIRECT stil; Als sensor = Groen, hervat draaien'.<br>5. <strong>Lichtshow:</strong> Programmeer de 3x3 LED-matrix op de hub zodat er knipperende kermiskleuren te zien zijn tijdens de rit.",
            "afsluiting": "Klassikale kermisparade: alle attracties draaien tegelijk! Reflectievragen: Wat gebeurt er als je een groot tandwiel aandrijft met een klein tandwiel? Hoe zorgen sensoren voor veiligheid in het dagelijks leven?",
            "differentiatie": {
                "uitdaging": "<strong>Steropdracht:</strong> Laat het reuzenrad na elke halve slag 3 seconden automatisch stoppen voor het in- en uitstappen van de passagiers.",
                "ondersteuning": "<strong>Ondersteuning:</strong> Laat leerlingen eerst de standaardmodel-instructie exact voltooien voordat ze eigen aanpassingen toevoegen."
            }
        }
    },
    {
        "id": 7,
        "titel": "LEGO Spike Prime: Geautomatiseerde Afvalsorteerder van de Toekomst",
        "kistNaam": "LEGO Spike Prime",
        "bouw": "Groep 7-8 (Bovenbouw)",
        "categorie": "Techniek & Bouwen",
        "afbeelding": "img/les_legospike_afval.jpg",
        "beschrijving": "Leerlingen lossen een wereldwijd duurzaamheidsprobleem op. Ze ontwerpen een gerobotiseerde sorteerstraat die met sensoren plastic, papier en restafval herkent en scheidt.",
        "link": "",
        "lesbrief": {
            "tijd": "90 minuten (of 2 dagdelen van 45 min)",
            "tijdsopbouw": {
                "voorbereiding": "10 min",
                "inleiding": "15 min",
                "kern": "45 min",
                "afsluiting": "20 min"
            },
            "organisatie": "Groepjes van 3: Constructeur, Software-engineer, Kwaliteitscontroleur",
            "dgDoelen": {
                "domein": "Domein 2: Ontwerpen & Maken — Kerndoel 23b Programmeren",
                "kerndoelenWonderwijs": [
                    "Kerndoel 23b: Complexe beslisstructuren (Als... Dan... Anders...), sensorkalibratie en servomotoraansturing in graden.",
                    "Kerndoel 23a: Iteratief ontwerpen en mechanische grijpers of duwers construeren.",
                    "Kerndoel 24c: De rol van robotica en automatisering in circulaire economie en milieubescherming onderzoeken."
                ],
                "leerlingDoelen": "De leerling kan: 1. Een geautomatiseerde sorteermachine ontwerpen en bouwen. 2. Een if/else-algoritme programmeren op basis van sensordata. 3. Uitleggen hoe industriële automatisering bijdraagt aan recycling."
            },
            "kistMateriaal": "LEGO Spike Prime sets (grote hub, krachtige motoren, kleursensor, afstandssensor, tandwielen, hefbomen)",
            "klasMateriaal": "Laptops/Chromebooks met SPIKE app, gekleurde teststeentjes (geel = plastic, blauw = papier, rood = restafval)",
            "voorbereiding": "Laad de hubs op en zet bakjes klaar met 'afval'-blokjes in geel, blauw en rood.",
            "inleiding": "Bespreek de plasticsoep en moderne recyclingfabrieken: 'Elke dag gooien we duizenden tonnen afval weg. Mensen kunnen dat onmogelijk met de hand sorteren. Hoe herkent een sorteermachine wat plastic is en wat papier?' Introduceer optische sensoren en robotarmen.",
            "kern": "1. <strong>Mechanisch Ontwerp:</strong> Bouw een transportgoot of robotarm aangedreven door de medium servomotor.<br>2. <strong>Sensoropstelling:</strong> Monteer de kleurensensor precies boven de sorteerplek.<br>3. <strong>Beslisboom Programmeren:</strong> Programmeer: 'Als Kleur = Geel (plastic), draai motor A naar 60 graden (Bak 1); Als Kleur = Blauw (papier), draai motor A naar -60 graden (Bak 2); Anders naar Bak 3'.<br>4. <strong>Nulpunt Reset:</strong> Zorg dat de robotarm na het wegdrukken altijd weer keurig terugkeert naar 0 graden.<br>5. <strong>De 10-Stuks Stresstest:</strong> Voer 10 willekeurige steentjes snel achter elkaar in. Haalt de machine een 100% foutloze score? Optimaliseer de reactietijd!",
            "afsluiting": "Presentatie van de sorteerlijnen. Reflectievragen: Wat gebeurt er als een steentje vies of verkleurd is? Hoe lost AI-computervisie dit op in echte fabrieken?",
            "differentiatie": {
                "uitdaging": "<strong>Steropdracht:</strong> Programmeer de ultrasone afstandssensor zodat de machine automatisch piept en stopt wanneer de opvangbak vol is.",
                "ondersteuning": "<strong>Ondersteuning:</strong> Geef een schematisch stroomdiagram van het beslisalgoritme mee als visuele leidraad."
            }
        }
    },
    {
        "id": 8,
        "titel": "Podcast Studio: De Wonderwijs Nieuwsradio & Spraakmakende Interviews",
        "kistNaam": "Podcast Studio",
        "bouw": "Groep 6-8 (Bovenbouw)",
        "categorie": "Mediawijsheid",
        "afbeelding": "img/les_podcast_radio.jpg",
        "beschrijving": "Richt een professionele audio-opnamestudio in de klas in. Leerlingen interviewen de directeur, een leerkracht of elkaar over actuele thema's en monteren realtime jingles.",
        "link": "",
        "lesbrief": {
            "tijd": "75 minuten",
            "tijdsopbouw": {
                "voorbereiding": "10 min",
                "inleiding": "15 min",
                "kern": "35 min",
                "afsluiting": "15 min"
            },
            "organisatie": "Redactiegroepjes van 4: Presentator/Interviewer, Gast, Geluidstechnicus, Redacteur/Tijdwaarnemer",
            "dgDoelen": {
                "domein": "Domein 1: Praktische Kennis — Kerndoel 22b Digitale Media & Informatie",
                "kerndoelenWonderwijs": [
                    "Kerndoel 22b: Journalistieke vaardigheden, open vragen formuleren, bronnen interviewen en de impact van audio op meningsvorming begrijpen.",
                    "Kerndoel 23a: Digitale audio-opnames maken, mengpaneel bedienen, volumes afstellen en sound effects mixen.",
                    "Kerndoel 24a: Auteursrecht van muziek/jingles respecteren en toestemming (privacy) vragen voor opname."
                ],
                "leerlingDoelen": "De leerling kan: 1. Een journalistiek interview voorbereiden met open vragen. 2. Professionele audioapparatuur bedienen (microfoons, mixer, koptelefoons). 3. Een boeiende audio-opname maken met jingles en strakke timing."
            },
            "kistMateriaal": "Podcast mengtafel, condensatormicrofoons op bureauarmen, popfilters, over-ear koptelefoons, SD-kaart / USB-kabels",
            "klasMateriaal": "Laptop/Chromebook met Audacity of Soundtrap (of interne SD-opname van het mengpaneel), kladblokken voor het draaiboek",
            "voorbereiding": "Zet de podcastset klaar op een rustige tafel in een lege spreekkamer of rustige hoek van het lokaal.",
            "inleiding": "Luister klassikaal naar een fragment van 1 minuut uit een populaire jeugdpodcast. Vraag: 'Waarom trekt de jingle meteen je aandacht? Wat is het verschil tussen een open vraag (Waarom vind je...) en een gesloten vraag (Vind je het leuk: ja/nee)?' Bespreek microfoondiscipline: praat recht in het popfilter op een vuistafstand.",
            "kern": "1. <strong>Thema Kiezen:</strong> Kies een prikkelend thema (bijv. 'Moet huiswerk worden afgeschaft?' of 'Hoe ziet school eruit in 2050?').<br>2. <strong>Draaiboek Maken:</strong> Jingle (10 sec) -> Welkom & Intro -> 3 dieptevragen aan de gast -> Grappig dilemma van de week -> Outro & bedankje.<br>3. <strong>Soundpads Instellen:</strong> Wijs grappige geluidseffecten toe onder de gekleurde knoppen van de mengtafel (applaus, lachband, gong).<br>4. <strong>Geluidscheck:</strong> Test de niveaus op de koptelefoons tegen oversturing (rode balkjes voorkomen!).<br>5. <strong>Opname:</strong> Neem de podcast van maximaal 5 minuten op in één geconcentreerde live-take!",
            "afsluiting": "Klassikaal luistercafé: beluister de gemaakte podcasts. Beoordeel elkaar met tops en tips op interviewstijl, verstaanbaarheid en dynamiek.",
            "differentiatie": {
                "uitdaging": "<strong>Steropdracht:</strong> Monteer in Soundtrap een eigen gecomponeerde jingle met rechtenvrije loops onder het intro.",
                "ondersteuning": "<strong>Ondersteuning:</strong> Geef een overzicht met 10 sterke starters voor open interviewvragen mee."
            }
        }
    },
    {
        "id": 9,
        "titel": "3D Pennen: Dragende Bruggen & Architectuur Challenge",
        "kistNaam": "3D Pennen",
        "bouw": "Groep 5-8 (Midden- & Bovenbouw)",
        "categorie": "Creatief",
        "afbeelding": "img/les_3dpen_brug.jpg",
        "beschrijving": "Teken letterlijk in 3D in de lucht! Leerlingen ontwerpen dragende vakwerkconstructies van bioplastic en testen welke brug het meeste gewicht kan dragen.",
        "link": "",
        "lesbrief": {
            "tijd": "60 minuten",
            "tijdsopbouw": {
                "voorbereiding": "5 min",
                "inleiding": "10 min",
                "kern": "35 min",
                "afsluiting": "15 min"
            },
            "organisatie": "Duo's per 3D pen en hittebestendige tekenmat",
            "dgDoelen": {
                "domein": "Domein 2: Ontwerpen & Maken — Kerndoel 23a Creëren met Technologie",
                "kerndoelenWonderwijs": [
                    "Kerndoel 23a: Van een 2D bouwtekening/blauwdruk naar een fysiek 3D-object transformeren; materiaaleigenschappen van thermoplastisch polymeer begrijpen.",
                    "Kerndoel 22a: Begrijpen hoe additive manufacturing (laag-voor-laag 3D-printen) in moderne technologie werkt.",
                    "Kerndoel 23b: Constructielogica en ruimtelijk inzicht toepassen (driehoeksverbindingen vs. vierkanten)."
                ],
                "leerlingDoelen": "De leerling kan: 1. Veilig werken met een 3D pen en PLA bioplastic. 2. Een dragend vakwerk ontwerpen met driehoeksconstructies. 3. Losse 2D-componenten in de ruimte aan elkaar lassen tot een stevig 3D-bouwwerk."
            },
            "kistMateriaal": "3D Pennen, stroomadapters, hittebestendige siliconen matten, vingerbeschermers, ontwerpsjablonen",
            "klasMateriaal": "PLA filament in diverse kleuren, scharen, testgewichtjes (waterflesjes/gewichten), twee houten blokken als overspanning",
            "voorbereiding": "Sluit de adapters aan op veilige stekkerdozen en leg de matjes klaar. Zorg voor goede ventilatie in het lokaal.",
            "inleiding": "Veiligheidsinstructie: de metalen penpunt wordt 190°C! Raak deze nooit aan en leg de pen altijd in de houder. Demonstreer de magie van 3D: teken een vierkant op de mat, teken vervolgens een stutbalkje recht omhoog in de lucht, blaas 2 seconden zachtjes en laat zien hoe het plastic direct stolt.",
            "kern": "1. <strong>De Challenge:</strong> Bouw een brug met een vrije overspanning van minstens 15 cm die minstens 250 gram kan dragen.<br>2. <strong>Blauwdruk Schetsen:</strong> Schets eerst het vakwerk op papier. Waarom gebruiken ingenieurs bij echte bruggen altijd driehoeken? (Driehoeken kunnen niet vervormen).<br>3. <strong>2D Zijkanten Tekenen:</strong> Teken eerst de twee platte zijkanten van de brug op het siliconenmatje.<br>4. <strong>3D Assemblage:</strong> Zodra de zijkanten zijn afgekoeld, zet je ze rechtop en 'las' je dwarse stutbalken ertussen met een drupje vloeibaar filament.<br>5. <strong>Afwerken:</strong> Controleer alle lasnaden op stevigheid.",
            "afsluiting": "De Grote Sterktemeting! Plaats de bruggen tussen twee tafels. Hang een emmertje met gewichten aan het midden van de brug. Welke brug houdt het langst stand en waarom?",
            "differentiatie": {
                "uitdaging": "<strong>Steropdracht:</strong> Bouw een beweegbare ophaalbrug of een brug met een boogconstructie.",
                "ondersteuning": "<strong>Ondersteuning:</strong> Laat leerlingen overtrekken van voorgedrukte vakwerksjablonen onder een transparant bakpapiertje."
            }
        }
    },
    {
        "id": 10,
        "titel": "Piximakey: Magische Stop-Motion Animatie & Storytelling",
        "kistNaam": "Piximakey",
        "bouw": "Groep 3-8 (Alle bouwen)",
        "categorie": "Creatief",
        "afbeelding": "img/les_piximakey_animatie.jpg",
        "beschrijving": "Breng kleifiguurtjes en legopoppetjes tot leven beeldje voor beeldje. Leerlingen creëren hun eigen animatiefilm met de houten Piximakey studio koffer.",
        "link": "",
        "lesbrief": {
            "tijd": "75 minuten",
            "tijdsopbouw": {
                "voorbereiding": "10 min",
                "inleiding": "15 min",
                "kern": "35 min",
                "afsluiting": "15 min"
            },
            "organisatie": "Groepjes van 3: Regisseur/Scenarioschrijver, Animator/Poppenspeler, Cameraman/Editor",
            "dgDoelen": {
                "domein": "Domein 2: Ontwerpen & Maken — Kerndoel 23a Creëren met Technologie",
                "kerndoelenWonderwijs": [
                    "Kerndoel 23a: Een multimediaal verhaal (storyboard, personages, decors) digitaal vormgeven en produceren.",
                    "Kerndoel 22b: Begrijpen van filmische illusie, framerates (10-12 foto's per seconde = vloeiende beweging) en visuele dramaturgie.",
                    "Kerndoel 24b: Samenwerken in filmploegen met duidelijke taakverdeling en geduld."
                ],
                "leerlingDoelen": "De leerling kan: 1. Een kort storyboard maken met begin, midden en eind. 2. De techniek van stop-motion en onion skinning toepassen. 3. Geluidseffecten en titels toevoegen aan een digitale animatie."
            },
            "kistMateriaal": "Piximakey houten koffers (uitklapbaar tot ministudio), houten iPad standaards met vaste hoek",
            "klasMateriaal": "Tablets met de gratis Piximakey app, plasticine boetseerklei, gekleurd achtergrondpapier, lego poppetjes",
            "voorbereiding": "Klap de houten koffers open op stevige tafels en plak ze vast met een klein stukje schilderstape zodat de camera absoluut stilstaat.",
            "inleiding": "Toon een kort fragment van Shaun the Sheep of Buurman & Buurman. Vraag: 'Hoe kunnen kleipoppetjes rennen als ze geen motortje hebben?' Leg het principe van stop-motion uit: film is een snelle reeks foto's (12 frames per seconde).",
            "kern": "1. <strong>Kort Verhaal:</strong> Bedenk een verhaaltje van max. 15 seconden (Begin -> Verrassing -> Oplossing).<br>2. <strong>Karakters Maken:</strong> Boetseer 1 of 2 kleikarakters met een stevige, platte voet zodat ze niet omvallen.<br>3. <strong>De Gouden Regel:</strong> Beweeg het figuurtje slechts 2 millimeter, haal alle handen uit beeld, en druk op de rode fotoknop.<br>4. <strong>Onion Skinning:</strong> Gebruik de schaduwfunctie van het vorige beeldje om te controleren of de beweging vloeiend is.<br>5. <strong>Geluid & Effecten:</strong> Voeg in de app passende geluidseffecten toe (bijv. een 'boing', voetstappen of een plons).",
            "afsluiting": "De Wonderwijs Filmpremière op het digibord met applaus! Bespreek: wat maakte een animatie vloeiend en wat maakte het schokkerig?",
            "differentiatie": {
                "uitdaging": "<strong>Steropdracht:</strong> Laat een voorwerp 'vliegen' of transformeren van vorm door tussenbeeldjes slim aan te passen.",
                "ondersteuning": "<strong>Ondersteuning:</strong> Gebruik kant-en-klare LEGO minifiguren in plaats van klei voor snellere stabiliteit."
            }
        }
    },
    {
        "id": 11,
        "titel": "Ozobot: Kleurcodes & Doolhof Navigatie",
        "kistNaam": "Ozobot",
        "bouw": "Groep 3-5 (Middenbouw)",
        "categorie": "Programmeren",
        "afbeelding": "img/les_ozobot_doolhof.jpg",
        "beschrijving": "Teken met stiften routes en kleurcodes op papier. De minirobot herkent kleurenvolgordes met optische sensoren en voert acties uit zoals turboversnelling, omkeren en pirouettes.",
        "link": "",
        "lesbrief": {
            "tijd": "50 minuten",
            "tijdsopbouw": {
                "voorbereiding": "5 min",
                "inleiding": "10 min",
                "kern": "25 min",
                "afsluiting": "10 min"
            },
            "organisatie": "Tweetallen per Ozobot",
            "dgDoelen": {
                "domein": "Domein 2: Ontwerpen & Maken — Kerndoel 23b Programmeren",
                "kerndoelenWonderwijs": [
                    "Kerndoel 23b: Analoge en digitale codeerprincipes; algoritmes ontwerpen via visuele kleurencodes; oorzaak en gevolg.",
                    "Kerndoel 22a: Werking van optische sensoren en lijnvolgers begrijpen; input leidt tot output.",
                    "Kerndoel 22c: Kleurencodes als binaire/gecodeerde datataal ontcijferen."
                ],
                "leerlingDoelen": "De leerling kan: 1. De werking van optische sensoren uitleggen. 2. Nauwkeurige stiftlijnen en kleurcodes tekenen volgens specificaties. 3. Een logische route ontwerpen met vertakkingen en snelheidsveranderingen."
            },
            "kistMateriaal": "Ozobot Bit/Evo robots, speciale stiften (zwart, rood, groen, blauw), kleurcode referentiekaarten, kalibreerkaarten",
            "klasMateriaal": "Witte A3 tekenvellen, linialen, potloden, correctiestickers (witte tape)",
            "voorbereiding": "Kalibreer de Ozobots vooraf op de zwarte kalibratiestip en controleer of de viltstiften goed vloeien.",
            "inleiding": "Laat een Ozobot over een wit vel rijden. Teken met een dikke zwarte stift een lijn: de robot vindt direct de lijn en volgt hem! Teken nu een blokje [rood-groen-blauw] op de lijn: de robot begint ineens razendsnel te spinnen! Vraag: 'Hoe leest deze robot zonder scherm onze opdrachten?' (Optische kleurensensoren onder de buik).",
            "kern": "1. <strong>De Challenge:</strong> De Ozobot is een slimme reddingsrobot die door een gevaarlijk doolhof naar het veilige basiskamp moet navigeren.<br>2. <strong>Tekenregels:</strong> Zwarte lijnen moeten precies 5 mm dik zijn (de breedte van de stiftpunt). Bochten mogen niet haaks zijn.<br>3. <strong>Kleurcodes Invoegen:</strong> Plaats kleurcombinaties voor kruispunten (bijv. linksaf [groen-zwart-rood], turbo [blauw-groen-blauw], U-bocht [blauw-rood-blauw]).<br>4. <strong>Testen & Debuggen:</strong> Als de Ozobot stopt of de verkeerde kant op gaat, inspecteren leerlingen de stiftlijnen met een liniaal en overplakken ze foutjes met een wit stickertje.",
            "afsluiting": "Wissel banen uit tussen de teams! Laat elkaars doolhoven kraken. Reflectievragen: Waarom kan een computer niet tegen onduidelijke instructies (zoals een vage stiftlijn)? Hoe verhoudt dit zich tot echte barcode- en QR-scanners in de supermarkt?",
            "differentiatie": {
                "uitdaging": "<strong>Steropdracht:</strong> Programmeer de Ozobot vervolgens via het digitale platform OzoBlockly op de tablet.",
                "ondersteuning": "<strong>Ondersteuning:</strong> Geef doolhofbladen met voorgedrukte stippellijnen en vakjes voor de kleurcodes."
            }
        }
    },
    {
        "id": 12,
        "titel": "ClassVR: Virtuele Expeditie door het Menselijk Lichaam & Ruimte",
        "kistNaam": "VR Brillen",
        "bouw": "Groep 6-8 (Bovenbouw)",
        "categorie": "Mediawijsheid",
        "afbeelding": "img/les_classvr_expeditie.jpg",
        "beschrijving": "Stap fysiek in de menselijke bloedbaan of zweef langs de ringen van Saturnus. Leerlingen ervaren Virtual Reality en ontdekken hoe immersieve 3D-simulaties werken.",
        "link": "",
        "lesbrief": {
            "tijd": "60 minuten",
            "tijdsopbouw": {
                "voorbereiding": "10 min",
                "inleiding": "10 min",
                "kern": "30 min",
                "afsluiting": "10 min"
            },
            "organisatie": "Tweetallen: om en om 10 minuten kijken en 10 minuten observeren/verslagleggen",
            "dgDoelen": {
                "domein": "Domein 1: Praktische Kennis — Kerndoel 22b Digitale Media & Informatie",
                "kerndoelenWonderwijs": [
                    "Kerndoel 22b: Kritisch onderzoeken hoe virtuele werelden (VR, AR, simulaties) worden gecreëerd en onze waarneming beïnvloeden.",
                    "Kerndoel 22a: Begrijpen hoe gyroscopen en stereoscopische lenzen een 3D-diepte-illusie en 360-graden tracking creëren.",
                    "Kerndoel 24b: Schermtijd, kijkdiscipline en het effect van immersieve technologie op het menselijk brein analyseren."
                ],
                "leerlingDoelen": "De leerling kan: 1. Uitleggen hoe Virtual Reality een 3D-diepte illusie wekt. 2. Gerichte onderzoeksvragen beantwoorden op basis van een virtuele verkenning. 3. Kritisch reflecteren op de kansen en gevaren van meeslepende virtuele werelden."
            },
            "kistMateriaal": "ClassVR brillenset in koffer met laadsysteem, leerkracht tablet voor het ClassVR beheerportaal",
            "klasMateriaal": "Klassikale werkbladen 'Expeditie Menselijk Lichaam / Zonnestelsel', potloden",
            "voorbereiding": "Zet de brillen aan in de koffer, controleer of ze verbonden zijn met het schoolnetwerk en laad de playlist klaar in het leerkrachtportaal.",
            "inleiding": "Veiligheids- en kijkprotocol: 1. Altijd rustig zittend op een stoel rondkijken (niet rondlopen om valgevaar te voorkomen). 2. Bril met beide handen vasthouden. 3. Hand opsteken bij lichte duizeligheid (motion sickness). Leg kort uit hoe stereoscopisch zicht werkt: twee verschillende camerahoeken die in onze hersenen samensmelten tot diepte.",
            "kern": "1. <strong>Synchrone Lancering:</strong> De leerkracht lanceert via het portaal synchroon de 360-graden ervaring (bijv. 'Binnenkant van een kloppend menselijk hart' of 'Het oppervlak van Mars').<br>2. <strong>Onderzoeker A:</strong> Leerling A zet de bril op en verkent de omgeving. De leerkracht plaatst een digitaal 'focuspunt' (POI) op een hartklep of krater.<br>3. <strong>Co-Piloot B:</strong> Leerling B fungeert als Co-Piloot op aarde en stelt gerichte onderzoeksvragen vanaf het werkblad.<br>4. <strong>Rollen Wisselen:</strong> Na 10 minuten wisselen de rollen om zodat beide leerlingen actief kijken én noteren.<br>5. <strong>Verslaglegging:</strong> Leerlingen schetsen en benoemen de onderdelen die ze in 3D rondom zich zagen zweven.",
            "afsluiting": "Klassikaal napraten: Hoe voelde het om 'in' het hart te staan in vergelijking met een plaatje in een schoolboek? Waarvoor wordt VR tegenwoordig gebruikt buiten school (bijv. chirurgen die operaties oefenen, piloten in vluchtsimulators)?",
            "differentiatie": {
                "uitdaging": "<strong>Steropdracht:</strong> Laat leerlingen nadenken over een ethisch dilemma: Zou je een VR-bril 8 uur per dag op willen hebben in een virtuele wereld (Metaverse)? Waarom wel/niet?",
                "ondersteuning": "<strong>Ondersteuning:</strong> Begeleid leerlingen die gevoelig zijn voor beweging met kortere kijktijden van 3 tot 5 minuten."
            }
        }
    }
];
window.standaardLesideeen = standaardLesideeen;

window.verrijkLesideeen = function(ideeenLijst) {
    if (!ideeenLijst || ideeenLijst.length === 0) {
        return [...standaardLesideeen];
    }
    return ideeenLijst.map(idee => {
        const tekst = ((idee.titel || '') + ' ' + (idee.beschrijving || '') + ' ' + (idee.kistNaam || '')).toLowerCase();

        // 1. Zoek match in standaardLesideeen
        let match = standaardLesideeen.find(s => s.id == idee.id);
        if (!match) {
            match = standaardLesideeen.find(s => {
                const sTitel = s.titel.toLowerCase();
                const sKist = s.kistNaam.toLowerCase();
                return (idee.titel && sTitel.includes(idee.titel.toLowerCase())) ||
                       (idee.titel && idee.titel.toLowerCase().includes(sKist)) ||
                       (idee.titel && sTitel.includes(idee.titel.toLowerCase().split(':')[0])) ||
                       (idee.kistNaam && sKist === idee.kistNaam.toLowerCase());
            });
        }

        // 2. Bepaal canonieke kistNaam
        let kistNaam = match ? match.kistNaam : window.detecteerKistNaam(idee.titel, idee.beschrijving);
        // Corrigeer als idee.kistNaam foutief '3d pen' bevat voor een heel ander onderwerp (bijv. greenscreen of dash)
        if (idee.kistNaam && !(idee.kistNaam.toLowerCase().includes('3d') && (tekst.includes('green screen') || tekst.includes('dash') || tekst.includes('bee-bot') || tekst.includes('makey') || tekst.includes('micro:bit')))) {
            kistNaam = idee.kistNaam;
        }

        const template = window.getTemplateLesbriefVoorKist(kistNaam, idee);
        const afbeelding = (match ? match.afbeelding : (idee.afbeelding && !idee.afbeelding.includes('dashrobot') && !idee.afbeelding.includes('beebot') ? idee.afbeelding : window.getAfbeeldingVoorKist(kistNaam)));

        // 3. Zorg dat lesbrief compleet is en nooit '3d pennen' bevat voor andere lessen
        let lesbrief = idee.lesbrief;
        if (!lesbrief || !lesbrief.kistMateriaal || !lesbrief.dgDoelen || (lesbrief.kistMateriaal.toLowerCase().includes('3d pen') && !kistNaam.toLowerCase().includes('3d pen'))) {
            lesbrief = match ? match.lesbrief : template;
        }

        const bouw = match ? match.bouw : (idee.bouw || idee.doelgroep || "Alle groepen");
        const titel = match ? match.titel : idee.titel;
        const beschrijving = match ? match.beschrijving : idee.beschrijving;
        const categorie = match ? match.categorie : (idee.categorie || "Programmeren");
        const moeilijkheid = match && match.moeilijkheid ? match.moeilijkheid : (idee.moeilijkheid || (bouw.includes("1-2") ? "Beginner ⭐" : (bouw.includes("7-8") ? "Uitdagend ⭐⭐⭐" : "Gemiddeld ⭐⭐")));

        return {
            ...idee,
            id: idee.id,
            titel: titel,
            beschrijving: beschrijving,
            kistNaam: kistNaam,
            afbeelding: afbeelding,
            lesbrief: lesbrief,
            bouw: bouw,
            doelgroep: bouw,
            moeilijkheid: moeilijkheid,
            categorie: categorie
        };
    });
};

let lesideeen = window.verrijkLesideeen(safeGetLocal('ww_lesideeen_v16', standaardLesideeen));

window.cloudLeerlijnen = []; 
let actieveLesideeFilter = 'Alle';
let actieveLesideeZoekterm = '';
let actieveDocentFilter = 'Alle';
let actieveDocentZoekterm = '';
let currentPdfs = [];

const ictTips = [
    "Gebruik Canva Education (gratis voor scholen) om leerlingen zelf interactieve posters of presentaties te laten ontwerpen.",
    "Laat kleuters bij de Bee-Bot eerst de route met hun eigen voeten lopen: dit 'embodied learning' versterkt het ruimtelijk inzicht.",
    "Met de greenscreen-methode en de app DoInk nemen leerlingen binnen 15 minuten een live nieuwsjournaal of boekbespreking op.",
    "Gebruik de Micro:bit versnellingsmeter als een stappenteller tijdens de gymles om bewegen en coderen direct te combineren.",
    "Met Makey Makey en aluminiumfolie maken leerlingen in groep 5 binnen no-time een werkend drumstel of interactieve quizvloer.",
    "Laat leerlingen bij LEGO Spike altijd in tweetallen werken met een vaste rol: één 'Bouwmeester' en één 'Programmeur' die per missie wisselen.",
    "Bij stop-motion animatie met Piximakey geldt de gouden regel: 12 foto's per seconde zorgt voor een vloeiende, magische kinderfilm!",
    "Bespreek tijdens een podcast-les ook online privacy: wie mag jouw stem horen en welke persoonlijke gegevens deel je liever niet online?"
];
window.ictTips = ictTips;

window.updateAftelkalender = function() {
    const daysEl = document.getElementById('countdownDaysValue');
    const unitEl = document.getElementById('countdownDaysUnit');
    const badgeEl = document.getElementById('countdownTrendBadge');
    const infoEl = document.getElementById('countdownPeriodeInfo');
    const barEl = document.getElementById('countdownProgressBar');
    const startEl = document.getElementById('countdownStartDatum');
    const eindEl = document.getElementById('countdownEindDatum');

    if (!daysEl) return;

    if (!periodes || periodes.length === 0) {
        daysEl.innerText = "--";
        if (infoEl) infoEl.innerText = "Geen actieve uitleenperiode ingesteld.";
        return;
    }

    const nu = new Date();
    // 1. Zoek actieve periode van dit moment
    let actievePeriode = periodes.find(p => {
        const s = new Date(p.start);
        const e = new Date(p.eind);
        e.setHours(23, 59, 59, 999);
        return nu >= s && nu <= e;
    });

    // 2. Zo niet actief, neem eerstvolgende toekomstige periode
    if (!actievePeriode) {
        actievePeriode = periodes.filter(p => new Date(p.start) > nu).sort((a,b) => new Date(a.start) - new Date(b.start))[0];
    }
    // 3. Fallback naar eerste periode
    if (!actievePeriode) {
        actievePeriode = periodes[0];
    }

    if (actievePeriode) {
        const startDatum = new Date(actievePeriode.start);
        const eindDatum = new Date(actievePeriode.eind);
        eindDatum.setHours(23, 59, 59, 999);

        const totaalDagen = Math.max(1, Math.round((eindDatum - startDatum) / (1000 * 60 * 60 * 24)));
        const resterendeMs = eindDatum - nu;
        const resterendeDagen = Math.max(0, Math.ceil(resterendeMs / (1000 * 60 * 60 * 24)));
        const verstrekenDagen = Math.max(0, Math.min(totaalDagen, totaalDagen - resterendeDagen));
        const percentageVerstreken = Math.min(100, Math.max(5, Math.round((verstrekenDagen / totaalDagen) * 100)));

        daysEl.innerText = resterendeDagen;
        if (unitEl) unitEl.innerText = resterendeDagen === 1 ? "dag tot inleverdag" : "dagen tot inleverdag";
        if (badgeEl) {
            badgeEl.innerText = resterendeDagen <= 5 ? "⚠️ Inleverweek!" : "⏳ Lopende periode";
            badgeEl.style.color = resterendeDagen <= 5 ? "#ef4444" : "#166534";
        }
        if (infoEl) infoEl.innerText = `Periode: ${actievePeriode.naam} • Breng kisten compleet retour`;
        if (barEl) barEl.style.width = percentageVerstreken + '%';
        if (startEl) startEl.innerText = `Start: ${window.formatteerDatumNL(actievePeriode.start)}`;
        if (eindEl) eindEl.innerText = `Inleverdag: ${window.formatteerDatumNL(actievePeriode.eind)}`;
    }
};

window.toonWillekeurigeTip = function() { 
    const tipElement = document.getElementById('bentoTipText') || document.getElementById('tipText'); 
    const tips = (window.ictTips && window.ictTips.length > 0) ? window.ictTips : (typeof ictTips !== 'undefined' ? ictTips : []);
    if (tipElement && tips.length > 0) {
        const gekozen = tips[Math.floor(Math.random() * tips.length)];
        tipElement.innerText = `"${gekozen.replace(/^Tip:\s*/i, '')}"`;
    } 
};

// ==========================================
// IMAGE COMPRESSIE HULP-FUNCTIE (Canvas Web-optimalisatie)
// ==========================================
window.compressImage = function(fileOrDataUrl, maxWidth = 1440, maxHeight = 1080, quality = 0.82) {
    return new Promise((resolve) => {
        if (!fileOrDataUrl) {
            resolve('');
            return;
        }
        const img = new Image();
        img.onload = () => {
            let width = img.width;
            let height = img.height;

            if (width > maxWidth || height > maxHeight) {
                if (width / height > maxWidth / maxHeight) {
                    height = Math.round((height * maxWidth) / width);
                    width = maxWidth;
                } else {
                    width = Math.round((width * maxHeight) / height);
                    height = maxHeight;
                }
            }

            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, width);
            canvas.height = Math.max(1, height);
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, width, height);
            ctx.drawImage(img, 0, 0, width, height);

            try {
                const compressed = canvas.toDataURL('image/jpeg', quality);
                resolve(compressed);
            } catch(e) {
                resolve(typeof fileOrDataUrl === 'string' ? fileOrDataUrl : '');
            }
        };
        img.onerror = () => {
            resolve(typeof fileOrDataUrl === 'string' ? fileOrDataUrl : '');
        };

        if (typeof fileOrDataUrl === 'string') {
            img.src = fileOrDataUrl;
        } else {
            const reader = new FileReader();
            reader.onload = (e) => { img.src = e.target.result; };
            reader.onerror = () => resolve('');
            reader.readAsDataURL(fileOrDataUrl);
        }
    });
};

// ==========================================
// ATTACHMENT STORE (IndexedDB + Cloud Chunks)
// ==========================================
const AttachmentStore = {
    dbPromise: null,
    init() {
        if (!this.dbPromise) {
            this.dbPromise = new Promise((resolve) => {
                if (typeof indexedDB === 'undefined') {
                    resolve(null);
                    return;
                }
                const request = indexedDB.open("VerwonderlabAttachmentsDB", 1);
                request.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains("files")) {
                        db.createObjectStore("files", { keyPath: "id" });
                    }
                };
                request.onsuccess = () => resolve(request.result);
                request.onerror = (e) => {
                    console.warn("IndexedDB error:", e);
                    resolve(null);
                };
            });
        }
        return this.dbPromise;
    },

    async setFile(id, dataObj) {
        if (!id) return false;
        try {
            const db = await this.init();
            if (!db) return false;
            return new Promise((resolve) => {
                const tx = db.transaction("files", "readwrite");
                const store = tx.objectStore("files");
                store.put({ id: id, ...dataObj });
                tx.oncomplete = () => resolve(true);
                tx.onerror = (err) => {
                    console.warn("AttachmentStore setFile failed:", err);
                    resolve(false);
                };
            });
        } catch(e) {
            console.warn("AttachmentStore setFile exception:", e);
            return false;
        }
    },

    async getFile(id) {
        if (!id) return null;
        try {
            const db = await this.init();
            if (!db) return null;
            return new Promise((resolve) => {
                const tx = db.transaction("files", "readonly");
                const store = tx.objectStore("files");
                const req = store.get(id);
                req.onsuccess = () => resolve(req.result ? (req.result.data || null) : null);
                req.onerror = () => resolve(null);
            });
        } catch(e) {
            console.warn("AttachmentStore getFile exception:", e);
            return null;
        }
    },

    async removeFile(id) {
        if (!id) return;
        try {
            const db = await this.init();
            if (!db) return;
            return new Promise((resolve) => {
                const tx = db.transaction("files", "readwrite");
                const store = tx.objectStore("files");
                store.delete(id);
                tx.oncomplete = () => resolve(true);
                tx.onerror = () => resolve(false);
            });
        } catch(e) { console.warn("removeFile error:", e); }
    }
};

window.AttachmentStore = AttachmentStore;

async function saveFileToCloudChunks(fileId, dataUrl) {
    if (!window.firestoreDb || !window.firestoreDoc || !window.firestoreSetDoc || !dataUrl) return 0;
    try {
        const CHUNK_SIZE = 350 * 1024; // 350 KB per chunk (ruim onder 1MB Firestore limiet)
        const totalLen = dataUrl.length;
        const totalChunks = Math.ceil(totalLen / CHUNK_SIZE);
        for (let c = 0; c < totalChunks; c++) {
            const chunkPart = dataUrl.substr(c * CHUNK_SIZE, CHUNK_SIZE);
            await window.firestoreSetDoc(window.firestoreDoc(window.firestoreDb, "bestanden_chunks", `${fileId}_c${c}`), {
                fileId: fileId,
                chunkIndex: c,
                totalChunks: totalChunks,
                data: chunkPart
            });
        }
        return totalChunks;
    } catch(err) {
        console.warn("Opslaan cloud chunks mislukt:", err);
        return 0;
    }
}

async function loadFileFromCloudChunks(fileId, totalChunks) {
    if (!window.firestoreDb || !window.firestoreDoc || !window.firestoreGetDoc || !fileId) return null;
    try {
        const count = totalChunks || 1;
        let fullData = "";
        for (let c = 0; c < count; c++) {
            const snap = await window.firestoreGetDoc(window.firestoreDoc(window.firestoreDb, "bestanden_chunks", `${fileId}_c${c}`));
            if (!snap.exists()) return null;
            fullData += (snap.data().data || "");
        }
        return fullData.length > 0 ? fullData : null;
    } catch(err) {
        console.warn("Laden cloud chunks mislukt:", err);
        return null;
    }
}
window.loadFileFromCloudChunks = loadFileFromCloudChunks;

function slaDataOp() {
    try {
        localStorage.setItem('ww_periodes_v11', JSON.stringify(periodes));
        localStorage.setItem('ww_reserveringen_v11', JSON.stringify(reserveringen));
        localStorage.setItem('ww_verwijderde_reserveringen_v1', JSON.stringify(verwijderdeReserveringen));
        localStorage.setItem('ww_verwijderde_periodes_v1', JSON.stringify(verwijderdePeriodes));
        localStorage.setItem('ww_verwijderde_materialen_v1', JSON.stringify(verwijderdeMaterialen));
        
        // Zorg dat grote base64 data nooit de 5MB quota van localStorage overschrijdt
        try {
            localStorage.setItem('ww_leskisten_v15', JSON.stringify(leskisten));
        } catch(storageErr) {
            console.warn("LocalStorage quota bijna vol, bewaar compacte leskisten metadata:", storageErr);
            const compactKisten = leskisten.map(k => {
                if (!k.pdfs || !Array.isArray(k.pdfs)) return k;
                return {
                    ...k,
                    pdfs: k.pdfs.map(p => ({
                        fileId: p.fileId,
                        naam: p.naam,
                        grootte: p.grootte,
                        type: p.type,
                        totalChunks: p.totalChunks
                    }))
                };
            });
            localStorage.setItem('ww_leskisten_v15', JSON.stringify(compactKisten));
        }

        localStorage.setItem('ww_lesideeen_v16', JSON.stringify(lesideeen));
        
        try {
            // Sla een geoptimaliseerde versie op in localStorage (zonder megabytes aan base64 inhoud) zodat het direct en altijd succesvol opslaat
            const compactElearning = (elearningCursussen || []).map(c => {
                if (!c) return c;
                return {
                    id: c.id,
                    titel: c.titel,
                    categorie: c.categorie,
                    niveau: c.niveau,
                    duur: c.duur,
                    auteur: c.auteur,
                    thumbnail: c.thumbnail,
                    videoUrl: c.videoUrl,
                    omschrijving: c.omschrijving,
                    keySkills: c.keySkills,
                    certificaatTitel: c.certificaatTitel,
                    zichtbaar: c.zichtbaar !== false,
                    laatsteUpdate: c.laatsteUpdate,
                    lessen: Array.isArray(c.lessen) ? c.lessen.map(l => ({
                        id: l.id,
                        nummer: l.nummer,
                        icoon: l.icoon,
                        titel: l.titel,
                        beschrijving: l.beschrijving,
                        activiteiten: Array.isArray(l.activiteiten) ? l.activiteiten.map(a => ({
                            id: a.id,
                            titel: a.titel,
                            type: a.type,
                            typeLabel: a.typeLabel,
                            duur: a.duur,
                            ...(a.pdfUrl ? { pdfUrl: a.pdfUrl } : {})
                        })) : []
                    })) : []
                };
            });
            localStorage.setItem('ww_elearning_v1', JSON.stringify(compactElearning));
        } catch(storageErr) {
            console.warn("Quota warning ww_elearning_v1:", storageErr);
        }

        localStorage.setItem('ww_verwijderde_elearning_v1', JSON.stringify(verwijderdeElearning));
        localStorage.setItem('ww_elearning_progress_v1', JSON.stringify(elearningProgress));
        localStorage.setItem('ww_menu_config_v1', JSON.stringify(menuConfig));
        localStorage.setItem('ww_scholen_v1', JSON.stringify(scholen));
        localStorage.setItem('ww_beheerders_v1', JSON.stringify(beheerdersLijst));
        localStorage.setItem('ww_favorieten_v1', JSON.stringify(mijnFavorieten));
        localStorage.setItem('ww_meldingen_v1', JSON.stringify(meldingen));
        localStorage.setItem('ww_feedback_v1', JSON.stringify(feedbackLijst));
        localStorage.setItem('ww_feedback_config_v1', JSON.stringify(feedbackConfig));
        localStorage.setItem('ww_email_templates_v1', JSON.stringify(emailTemplates));
    } catch(e) { console.error("Opslagfout", e); }
}


const getVal = (id, def = "") => { const el = document.getElementById(id); return el ? el.value : def; };
const getCheck = (id, def = true) => { const el = document.getElementById(id); return el ? el.checked : def; };

// ==========================================
// 2. FIREBASE CLOUD CONNECTIE
// ==========================================
(async () => {
    try {
        const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js");
        const { initializeFirestore, getFirestore, collection, onSnapshot, doc, setDoc, deleteDoc, getDoc, getDocs, query, where } = await import("https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js");
        const { getStorage, ref, uploadString, getDownloadURL } = await import("https://www.gstatic.com/firebasejs/10.8.1/firebase-storage.js");
        const { getAuth, OAuthProvider, signInWithCredential, signInWithPopup, signInWithRedirect, getRedirectResult, signOut, onAuthStateChanged } = await import("https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js");

        const firebaseConfig = {
            apiKey: "AIzaSyCAvg6sZJBzkVhe7UH_jUzFmuoy6aYcYFM",
            authDomain: "verwonderlab-portaal.firebaseapp.com",
            projectId: "verwonderlab-portaal",
            storageBucket: "verwonderlab-portaal.firebasestorage.app",
            messagingSenderId: "778630419427",
            appId: "1:778630419427:web:02d9ddd753f3efed2846d6"
        };

        window.firebaseApp = initializeApp(firebaseConfig);
        let db;
        try {
            db = initializeFirestore(window.firebaseApp, { experimentalAutoDetectLongPolling: true });
        } catch (initErr) {
            db = getFirestore(window.firebaseApp);
        }
        const storage = getStorage(window.firebaseApp);
        const fbAuth = getAuth(window.firebaseApp);

        window.firebaseAuth = fbAuth;
        window.getFirebaseIdToken = async function() {
            try {
                if (fbAuth && fbAuth.currentUser) {
                    return await fbAuth.currentUser.getIdToken();
                }
            } catch (e) {}
            return null;
        };

        async function verwerkFirebaseMicrosoftResult(result) {
            if (!result || !result.user) return false;
            const user = result.user;
            const email = (user.email || (user.providerData && user.providerData[0] && user.providerData[0].email) || '').trim().toLowerCase();
            if (!email || !email.endsWith('@wonderwijs.nl')) {
                await signOut(fbAuth).catch(() => {});
                alert(`Toegang geweigerd: het account "${email || 'onbekend'}" hoort niet bij @wonderwijs.nl.`);
                return false;
            }
            const naam = (user.displayName || email.split('@')[0]).trim();
            localStorage.setItem('ww_huidige_email', email);
            localStorage.setItem('ww_huidige_leerkracht', naam);
            localStorage.setItem('auth_provider', 'microsoft_sso');
            const oauthCred = OAuthProvider.credentialFromResult(result);
            if (oauthCred && oauthCred.idToken) {
                localStorage.setItem('ww_ms_id_token', oauthCred.idToken);
                localStorage.setItem('ww_ms_token_exp', String(Date.now() + 3500 * 1000));
            } else {
                const fbJwt = await user.getIdToken();
                localStorage.setItem('ww_ms_id_token', fbJwt);
                localStorage.setItem('ww_ms_token_exp', String(Date.now() + 3500 * 1000));
            }
            if (oauthCred && oauthCred.accessToken) {
                localStorage.setItem('ww_ms_access_token', oauthCred.accessToken);
            }
            if (/(^|\/)login(\.html)?$/i.test(window.location.pathname)) {
                const target = sessionStorage.getItem('ww_redirect_after_login') || '/';
                sessionStorage.removeItem('ww_redirect_after_login');
                window.location.replace(target);
                return true;
            }
            if (typeof window.ensureDashboardLoaded === 'function') {
                await window.ensureDashboardLoaded();
            }
            if (typeof window.verbergLoginScherm === 'function') {
                window.verbergLoginScherm();
            } else {
                const loginOverlay = document.getElementById('wwSsoLoginOverlay');
                if (loginOverlay) loginOverlay.style.display = 'none';
                const oudScherm = document.getElementById('emailLoginScherm');
                if (oudScherm) oudScherm.style.display = 'none';
                const mainApp = document.querySelector('.dashboard-container') || document.getElementById('mainApp');
                if (mainApp) {
                    mainApp.style.removeProperty('display');
                    mainApp.style.opacity = '1';
                    mainApp.style.visibility = 'visible';
                }
            }
            if (typeof window.initPortaalNaLogin === 'function') {
                window.initPortaalNaLogin();
            }
            if (typeof window.updateSidebarUserProfile === 'function') {
                window.updateSidebarUserProfile();
            }
            if (typeof window.updateAdminButtonVisibility === 'function') {
                window.updateAdminButtonVisibility();
            }
            return true;
        }

        window.loginMetFirebaseMicrosoft = async function() {
            const provider = new OAuthProvider('microsoft.com');
            provider.setCustomParameters({
                tenant: 'organizations',
                prompt: 'select_account'
            });
            try {
                const result = await signInWithPopup(fbAuth, provider);
                return await verwerkFirebaseMicrosoftResult(result);
            } catch (err) {
                if (err && (err.code === 'auth/popup-blocked' || err.code === 'auth/operation-not-supported-in-this-environment')) {
                    await signInWithRedirect(fbAuth, provider);
                    return false;
                }
                console.error("Firebase Microsoft login fout:", err);
                throw err;
            }
        };

        // Verwerk eventuele terugkeer van Firebase Microsoft redirect
        getRedirectResult(fbAuth).then(async (res) => {
            if (res && res.user) {
                await verwerkFirebaseMicrosoftResult(res);
            }
        }).catch((err) => {
            console.warn("Firebase redirect result:", err);
        });

        window.signInFirebaseWithMicrosoft = async function(idToken) {
            if (!idToken) return null;
            if (fbAuth.currentUser) return fbAuth.currentUser;
            try {
                const provider = new OAuthProvider('microsoft.com');
                const cred = provider.credential({ idToken });
                const result = await signInWithCredential(fbAuth, cred);
                return result.user;
            } catch (e) {
                console.warn("Firebase Microsoft Auth koppeling:", e.code || '', e.message || e);
                return null;
            }
        };
        window.signOutFirebase = async function() {
            try { await signOut(fbAuth); } catch (e) {}
        };

        window.firestoreDb = db;
        window.firestoreDoc = doc;
        window.firestoreSetDoc = setDoc;
        window.firestoreGetDoc = getDoc;
        window.firestoreGetDocs = getDocs;

        const checkError = (err) => { 
            console.warn("Firebase snapshot error:", err); 
        };

        function ontdubbelBeheerdersDocs(docs) {
            const map = new Map();
            docs.forEach(d => {
                const bData = d.data();
                const bEmail = (bData && bData.email ? bData.email : '').trim().toLowerCase();
                if (!bEmail) return;
                if (!map.has(bEmail) || d.id === bEmail) {
                    map.set(bEmail, bData);
                }
            });
            return Array.from(map.values());
        }

        let _listenersStarted = false;
        async function startFirestoreListeners() {
            if (_listenersStarted) return;
            _listenersStarted = true;
            try {
                const initBeheerdersSnap = await getDocs(collection(db, "beheerders"));
                if (!initBeheerdersSnap.empty) {
                    beheerdersLijst = ontdubbelBeheerdersDocs(initBeheerdersSnap.docs);
                    slaDataOp();
                    if (typeof window.updateAdminButtonVisibility === "function") window.updateAdminButtonVisibility();
                }
            } catch (e) {
                console.warn("Initiële beheerders ophalen:", e);
            }

        // 0. Synchronisatie van definitief verwijderde items (werkt ook in Incognito en synchroniseert tussen alle apparaten)
        onSnapshot(doc(db, "instellingen", "verwijderde_items"), (snap) => {
            if (snap.exists()) {
                const data = snap.data();
                let gewijzigd = false;
                if (Array.isArray(data.verwijderdeReserveringen)) {
                    data.verwijderdeReserveringen.forEach(id => {
                        const s = String(id);
                        if (!verwijderdeReserveringen.includes(s)) {
                            verwijderdeReserveringen.push(s);
                            gewijzigd = true;
                        }
                    });
                }
                if (Array.isArray(data.verwijderdePeriodes)) {
                    data.verwijderdePeriodes.forEach(id => {
                        const s = String(id);
                        if (!verwijderdePeriodes.includes(s)) {
                            verwijderdePeriodes.push(s);
                            gewijzigd = true;
                        }
                    });
                }
                if (Array.isArray(data.verwijderdeMaterialen)) {
                    data.verwijderdeMaterialen.forEach(id => {
                        const s = String(id).trim();
                        const isId = /^\d+$/.test(s) || (/^[a-zA-Z0-9_-]{12,40}$/.test(s) && !s.includes(' '));
                        if (isId && !verwijderdeMaterialen.includes(s)) {
                            verwijderdeMaterialen.push(s);
                            gewijzigd = true;
                        }
                    });
                }
                if (gewijzigd) {
                    localStorage.setItem('ww_verwijderde_reserveringen_v1', JSON.stringify(verwijderdeReserveringen));
                    localStorage.setItem('ww_verwijderde_periodes_v1', JSON.stringify(verwijderdePeriodes));
                    localStorage.setItem('ww_verwijderde_materialen_v1', JSON.stringify(verwijderdeMaterialen));
                    reserveringen = reserveringen.filter(r => !verwijderdeReserveringen.includes(String(r.id)) && (!r._docId || !verwijderdeReserveringen.includes(r._docId)));
                    periodes = window.deduplicatePeriodes(periodes);
                    leskisten = leskisten.filter(k => k && !verwijderdeMaterialen.includes(String(k.id)) && (!k._docId || !verwijderdeMaterialen.includes(k._docId)));
                    slaDataOp();
                    if (typeof renderBeheerdersTabellen === "function") renderBeheerdersTabellen();
                    if (window.renderReserveringsGrid) window.renderReserveringsGrid();
                    if (window.updateKalenderEnLijst) window.updateKalenderEnLijst();
                    if (window.renderMijnReserveringen) window.renderMijnReserveringen();
                }
            }
        }, checkError);

        // Tabellen Ophalen
        onSnapshot(collection(db, "periodes"), (snapshot) => { 
            if(!snapshot.empty) { 
                const cloudPeriodes = [];
                const gezienPNumsInFirestore = new Map();

                snapshot.docs.forEach(d => {
                    const data = d.data();
                    const cp = { ...data, _docId: d.id };
                    const pNum = window.getPeriodeNummer(cp);
                    const idStr = cp.id != null ? String(cp.id) : '';

                    // 1. Is deze periode gemarkeerd als verwijderd?
                    if (verwijderdePeriodes.includes(idStr) || verwijderdePeriodes.includes(d.id) || (pNum && verwijderdePeriodes.includes(String(pNum)))) {
                        deleteDoc(d.ref).catch(e => console.warn("Cloud cleanup verwijderde periode:", e));
                        return;
                    }

                    // 2. Ontdubbeling in Firestore: als er al een doc voor deze periode is, verwijder het duplicaat
                    if (pNum !== null) {
                        if (gezienPNumsInFirestore.has(pNum)) {
                            // Duplicaat doc in Firestore! Permanent verwijderen uit database
                            deleteDoc(d.ref).catch(e => console.warn("Cloud cleanup dubbele periode in Firestore:", e));
                            return;
                        }
                        gezienPNumsInFirestore.set(pNum, d.id);
                        cp.id = pNum;
                        if (!cp.naam || cp.naam.trim() === '') {
                            cp.naam = `Periode ${pNum} schooljaar 2026/2027`;
                        }
                    }

                    cloudPeriodes.push(cp);
                });

                // Voeg toe aan periodes array en ontdubbel
                cloudPeriodes.forEach(cp => {
                    const idx = periodes.findIndex(p => {
                        const pNumA = window.getPeriodeNummer(p);
                        const pNumB = window.getPeriodeNummer(cp);
                        if (pNumA !== null && pNumB !== null) return pNumA === pNumB;
                        return p.id == cp.id || String(p.id) === String(cp.id);
                    });
                    if (idx > -1) {
                        periodes[idx] = { ...periodes[idx], ...cp };
                    } else {
                        periodes.push(cp);
                    }
                });

                periodes = window.deduplicatePeriodes(periodes);
            }
            slaDataOp(); 
            if(typeof renderBeheerdersTabellen === "function") renderBeheerdersTabellen(); 
            if(typeof window.updateKalenderEnLijst === "function") window.updateKalenderEnLijst(); 
            if(typeof window.updateAftelkalender === "function") window.updateAftelkalender(); 
        }, checkError);

        onSnapshot(collection(db, "scholen"), (snapshot) => { 
            if(!snapshot.empty) { 
                const cloudScholen = snapshot.docs.map(d => d.data());
                cloudScholen.forEach(cs => {
                    const idx = scholen.findIndex(s => (s.id && cs.id && s.id == cs.id) || (s.naam && cs.naam && s.naam.toLowerCase() === cs.naam.toLowerCase()));
                    if (idx > -1) scholen[idx] = cs; else scholen.push(cs);
                });
            }
            slaDataOp(); 
            if(typeof renderBeheerdersTabellen === "function") renderBeheerdersTabellen(); 
            if(typeof window.laadProfielPagina === "function") window.laadProfielPagina();
        }, checkError);
        onSnapshot(collection(db, "beheerders"), (snapshot) => { 
            if(!snapshot.empty) { 
                beheerdersLijst = ontdubbelBeheerdersDocs(snapshot.docs);
                const curEmail = (localStorage.getItem('ww_huidige_email') || '').trim().toLowerCase();
                if (['d.hollink@wonderwijs.nl', 'verwonderlab@wonderwijs.nl'].includes(curEmail)) {
                    const existingEmailIds = new Set(snapshot.docs.map(d => d.id));
                    snapshot.docs.forEach(d => {
                        const bData = d.data();
                        const bEmail = (bData && bData.email ? bData.email : '').trim().toLowerCase();
                        if (bEmail && d.id !== bEmail) {
                            if (existingEmailIds.has(bEmail)) {
                                deleteDoc(d.ref).catch(() => {});
                            } else {
                                setDoc(doc(db, "beheerders", bEmail), bData, { merge: true })
                                    .then(() => deleteDoc(d.ref).catch(() => {}))
                                    .catch(() => {});
                            }
                        }
                    });
                }
                slaDataOp(); 
                if(typeof renderBeheerdersTabellen === "function") renderBeheerdersTabellen(); 
            } else { 
                beheerdersLijst = []; 
                slaDataOp(); 
                if(typeof renderBeheerdersTabellen === "function") renderBeheerdersTabellen(); 
            }
            if(typeof window.updateAdminButtonVisibility === "function") window.updateAdminButtonVisibility();
        }, checkError);
        onSnapshot(collection(db, "leskisten"), (snapshot) => { 
            if(!snapshot.empty) { 
                const cloudKisten = [];
                snapshot.docs.forEach(d => {
                    const ck = { ...d.data(), _docId: d.id };
                    const idStr = ck.id != null ? String(ck.id) : '';
                    const isVerwijderd = (idStr && verwijderdeMaterialen.includes(idStr)) 
                        || (d.id && verwijderdeMaterialen.includes(d.id));

                    if (isVerwijderd) {
                        deleteDoc(d.ref).catch(e => console.warn("Firestore cleanup verwijderde leskist:", e));
                        return;
                    }
                    cloudKisten.push(ck);
                });

                const cloudMap = new Map();
                cloudKisten.forEach(ck => {
                    const key = ck.id != null ? String(ck.id) : (ck._docId || '');
                    if (key) cloudMap.set(key, ck);
                });

                // Behoud lokale materialen die nog niet in de cloud staan en NIET verwijderd zijn
                leskisten.forEach(lk => {
                    if (!lk) return;
                    const lkIdStr = lk.id != null ? String(lk.id) : '';
                    const isVerwijderd = (lkIdStr && verwijderdeMaterialen.includes(lkIdStr)) 
                        || (lk._docId && verwijderdeMaterialen.includes(lk._docId));

                    if (!isVerwijderd && lkIdStr) {
                        if (!cloudMap.has(lkIdStr)) {
                            cloudMap.set(lkIdStr, lk);
                        }
                    }
                });

                leskisten = Array.from(cloudMap.values()).map(ck => {
                    const local = leskisten.find(lk => lk && (String(lk.id) === String(ck.id) || (ck._docId && lk._docId === ck._docId)));
                    
                    // Afbeelding: behoud lokale geüploade foto als cloud nog placeholder heeft
                    let mergedAfbeelding = ck.afbeelding;
                    if ((!mergedAfbeelding || mergedAfbeelding === defaultImg) && (local && local.afbeelding && local.afbeelding !== defaultImg)) {
                        mergedAfbeelding = local.afbeelding;
                    }

                    // PDFs / Leskaarten: behoud metadata én bestandsdata, nooit overschrijven met leeg
                    const localPdfs = (local && Array.isArray(local.pdfs)) ? local.pdfs : [];
                    const cloudPdfs = (ck && Array.isArray(ck.pdfs)) ? ck.pdfs : [];
                    const mergedPdfs = [];

                    cloudPdfs.forEach(cp => {
                        const lp = localPdfs.find(p => (cp.fileId && p.fileId === cp.fileId) || (cp.naam && p.naam === cp.naam));
                        mergedPdfs.push({
                            ...cp,
                            data: (lp && lp.data) ? lp.data : (cp.data || null)
                        });
                    });

                    // Behoud eventueel net toegevoegde lokale leskaarten die nog niet in cloud zitten
                    localPdfs.forEach(lp => {
                        const existsInCloud = mergedPdfs.some(mp => (lp.fileId && mp.fileId === lp.fileId) || (lp.naam && mp.naam === lp.naam));
                        if (!existsInCloud) {
                            mergedPdfs.push(lp);
                        }
                    });

                    let mergedGalerij = (ck.galerij && Array.isArray(ck.galerij) && ck.galerij.length > 0) 
                        ? ck.galerij 
                        : (local && Array.isArray(local.galerij) ? local.galerij : []);
                    let mergedExterneLink = ck.externeLink || (local ? local.externeLink : '');
                    let mergedExterneLinkTitel = ck.externeLinkTitel || (local ? local.externeLinkTitel : '');

                    return {
                        ...ck,
                        afbeelding: mergedAfbeelding,
                        pdfs: mergedPdfs,
                        galerij: mergedGalerij,
                        externeLink: mergedExterneLink,
                        externeLinkTitel: mergedExterneLinkTitel
                    };
                }).sort((a, b) => (a.naam || '').localeCompare((b.naam || ''), 'nl', { sensitivity: 'base', numeric: true }));

                slaDataOp(); 
                if(typeof renderBeheerdersTabellen === "function") renderBeheerdersTabellen(); 
                if(window.renderReserveringsGrid) window.renderReserveringsGrid(); 
            } 
        }, checkError);
        onSnapshot(collection(db, "lesideeen"), (snapshot) => { 
            if(!snapshot.empty) { 
                const cloudIdeeen = snapshot.docs.map(d => d.data());
                // Zorg dat cloud-lesideeën altijd verrijkt zijn met passende afbeeldingen en complete lesbrieven
                lesideeen = window.verrijkLesideeen(cloudIdeeen);
                slaDataOp(); 
                if(typeof renderBeheerdersTabellen === "function") renderBeheerdersTabellen(); 
                if(window.renderLesideeenGrid) window.renderLesideeenGrid(); 
            } 
        }, checkError);
        window.publiekeBezetting = [];
        onSnapshot(collection(db, "bezetting"), (snapshot) => {
            window.publiekeBezetting = snapshot.docs.map(d => ({ ...d.data(), _docId: d.id }));
            if (typeof renderLeskistenGrid === "function") renderLeskistenGrid();
            if (typeof window.verversReserveringPeriodeOpties === "function") window.verversReserveringPeriodeOpties();
        }, checkError);

        const huidigeEmailVoorRes = (localStorage.getItem('ww_huidige_email') || '').trim().toLowerCase();
        const isAdminVoorRes = (typeof window.isHuidigeGebruikerBeheerder === 'function' && window.isHuidigeGebruikerBeheerder())
            || ['d.hollink@wonderwijs.nl', 'verwonderlab@wonderwijs.nl'].includes(huidigeEmailVoorRes);
        const reserveringenQuery = isAdminVoorRes
            ? collection(db, "reserveringen")
            : query(collection(db, "reserveringen"), where("aanvragerEmail", "==", huidigeEmailVoorRes));

        onSnapshot(reserveringenQuery, (snapshot) => { 
            if(!snapshot.empty) { 
                const cloudRes = [];
                snapshot.docs.forEach(d => {
                    const cr = { ...d.data(), _docId: d.id };
                    const idStr = cr.id != null ? cr.id.toString() : '';
                    
                    // Filter direct items die verwijderd zijn of test items
                    const isVerwijderd = verwijderdeReserveringen.includes(idStr) 
                        || verwijderdeReserveringen.includes(d.id)
                        || idStr === '5014'
                        || (cr.leerkracht === 'Test' && cr.aanvragerEmail === 'JHendriks@wonderwijs.nl');

                    if (isVerwijderd) {
                        if (isAdminVoorRes) {
                            deleteDoc(d.ref).catch(e => console.warn("Firestore cleanup spook-reservering:", e));
                            if (idStr) deleteDoc(doc(db, "bezetting", idStr)).catch(() => {});
                        }
                        return;
                    }

                    cloudRes.push(cr);
                    // Synchroniseer voor admins alleen ontbrekende bezetting (max 1x per sessie, geen write-storm)
                    if (isAdminVoorRes && idStr && !window._bezettingBackfilled) {
                        const heeftAlBezetting = Array.isArray(window.publiekeBezetting) && window.publiekeBezetting.some(b => String(b.id || b._docId) === idStr && b.status === (cr.status || 'In afwachting'));
                        if (!heeftAlBezetting) {
                            setDoc(doc(db, "bezetting", idStr), {
                                id: cr.id,
                                kist: cr.kist || '',
                                kistId: cr.kistId || null,
                                periodeId: cr.periodeId || null,
                                status: cr.status || 'In afwachting'
                            }, { merge: true }).catch(() => {});
                        }
                    }
                });
                if (isAdminVoorRes) window._bezettingBackfilled = true;

                const reserveringScore = (cr) => {
                    let score = 0;
                    if (cr.kistId) score += 5;
                    if (Array.isArray(leskisten) && leskisten.some(k => k && k.naam === cr.kist)) score += 10;
                    if (cr.aangevraagdOp) score += 5;
                    if (cr.status === 'Geaccepteerd') score += 3;
                    ['klaar', 'opgehaald', 'ingeleverd', 'compleet', 'schade', 'nietOpgehaald'].forEach(f => {
                        if (cr[f]) score += 2;
                    });
                    if (cr.toelichting || cr.opmerking) score += 1;
                    return score;
                };

                const dedupByLogicalKey = new Map();
                const duplicateDocIds = [];
                cloudRes.forEach(cr => {
                    const persoon = (cr.aanvragerEmail || cr.leerkracht || '').trim().toLowerCase();
                    const perObj = typeof window.vindPeriode === 'function' ? window.vindPeriode(cr) : null;
                    const perId = perObj && perObj.id ? String(perObj.id) : String(cr.periodeId || cr.periode || '');
                    const kistNorm = typeof window.normaliseerMateriaalVergelijk === 'function'
                        ? window.normaliseerMateriaalVergelijk(cr.kist)
                        : (cr.kist || '').toLowerCase().trim();
                    const logicalKey = `${persoon}###${perId}###${kistNorm}`;

                    if (!persoon || !kistNorm) {
                        const fallbackKey = cr.id ? cr.id.toString() : cr._docId;
                        dedupByLogicalKey.set(fallbackKey, cr);
                        return;
                    }

                    if (!dedupByLogicalKey.has(logicalKey)) {
                        dedupByLogicalKey.set(logicalKey, cr);
                    } else {
                        const bestaand = dedupByLogicalKey.get(logicalKey);
                        if (reserveringScore(cr) > reserveringScore(bestaand)) {
                            if (bestaand._docId) duplicateDocIds.push({ docId: bestaand._docId, id: bestaand.id });
                            dedupByLogicalKey.set(logicalKey, cr);
                        } else {
                            if (cr._docId) duplicateDocIds.push({ docId: cr._docId, id: cr.id });
                        }
                    }
                });

                if (isAdminVoorRes && duplicateDocIds.length > 0) {
                    duplicateDocIds.forEach(dup => {
                        if (dup.docId) deleteDoc(doc(db, "reserveringen", dup.docId)).catch(() => {});
                        const dupIdStr = dup.id != null ? String(dup.id) : dup.docId;
                        if (dupIdStr) deleteDoc(doc(db, "bezetting", dupIdStr)).catch(() => {});
                    });
                }

                const cloudMap = new Map();
                dedupByLogicalKey.forEach(cr => {
                    const key = cr.id ? cr.id.toString() : cr._docId;
                    cloudMap.set(key, cr);
                });

                // Behoud alleen lokale reserveringen die nog niet in cloud staan en NIET verwijderd zijn
                reserveringen.forEach(lr => {
                    if (!lr) return;
                    const lrIdStr = lr.id != null ? lr.id.toString() : '';
                    const isVerwijderd = verwijderdeReserveringen.includes(lrIdStr) 
                        || (lr._docId && verwijderdeReserveringen.includes(lr._docId))
                        || lrIdStr === '5014'
                        || (lr.leerkracht === 'Test' && lr.aanvragerEmail === 'JHendriks@wonderwijs.nl');

                    if (!isVerwijderd && !cloudMap.has(lrIdStr)) {
                        const lrEmail = (lr.aanvragerEmail || '').trim().toLowerCase();
                        if (isAdminVoorRes || (lrEmail && lrEmail === huidigeEmailVoorRes)) {
                            cloudMap.set(lrIdStr, lr);
                        }
                    }
                });

                reserveringen = Array.from(cloudMap.values());
                // Synchroniseer periodes direct met beheersysteem
                reserveringen.forEach(r => {
                    const pObj = window.vindPeriode(r);
                    if (pObj && pObj.id) {
                        r.periodeId = parseInt(pObj.id);
                        r.periode = pObj.naam;
                        r.periodeNaam = pObj.naam;
                    }
                });
                reserveringen.sort((a, b) => {
                    const pA = window.vindPeriode(a);
                    const pB = window.vindPeriode(b);
                    const idA = parseInt(pA ? pA.id : a.periodeId) || 999;
                    const idB = parseInt(pB ? pB.id : b.periodeId) || 999;
                    if (idA !== idB) return idA - idB;
                    return (a.kist || '').localeCompare(b.kist || '', 'nl');
                });
            } else {
                reserveringen = reserveringen.filter(lr => {
                    if (!lr) return false;
                    const s = lr.id != null ? lr.id.toString() : '';
                    return !verwijderdeReserveringen.includes(s) && s !== '5014' && lr.leerkracht !== 'Test';
                });
            }
            slaDataOp(); 
            if(typeof renderBeheerdersTabellen === "function") renderBeheerdersTabellen(); 
            if(typeof window.updateKalenderEnLijst === "function") window.updateKalenderEnLijst(); 
            if(typeof window.renderMijnReserveringen === "function") window.renderMijnReserveringen(); 
            if(typeof window.renderStatistiekenTab === "function") window.renderStatistiekenTab(); 
            if(typeof window.renderReserveringsGrid === "function") window.renderReserveringsGrid(); 
        }, checkError);
        if (isAdminVoorRes) {
            onSnapshot(collection(db, "meldingen"), (snapshot) => { if(!snapshot.empty) { meldingen = snapshot.docs.map(d => d.data()); slaDataOp(); if(typeof renderBeheerdersTabellen === "function") renderBeheerdersTabellen(); } }, checkError);
            onSnapshot(collection(db, "feedback"), (snapshot) => { if(!snapshot.empty) { feedbackLijst = snapshot.docs.map(d => d.data()); slaDataOp(); if(typeof renderBeheerdersTabellen === "function") renderBeheerdersTabellen(); } }, checkError);
        }
        onSnapshot(doc(db, "instellingen", "feedback_config"), (snap) => {
            if (snap.exists()) {
                const cloudConfig = snap.data();
                if (cloudConfig) {
                    feedbackConfig = { ...defaultFeedbackConfig, ...cloudConfig };
                    if (!feedbackConfig.secties) feedbackConfig.secties = defaultFeedbackConfig.secties;
                    if (!feedbackConfig.extraVragen) feedbackConfig.extraVragen = [];
                    localStorage.setItem('ww_feedback_config_v1', JSON.stringify(feedbackConfig));
                    if (typeof window.renderFeedbackConfigTab === "function") {
                        window.renderFeedbackConfigTab();
                    }
                }
            }
        }, checkError);

        onSnapshot(doc(db, "instellingen", "email_templates"), (snap) => {
            if (snap.exists()) {
                const cloudTpl = snap.data();
                if (cloudTpl) {
                    emailTemplates = { ...defaultEmailTemplates, ...cloudTpl };
                    if (!emailTemplates.goedkeuring) emailTemplates.goedkeuring = defaultEmailTemplates.goedkeuring;
                    if (!emailTemplates.feedback) emailTemplates.feedback = defaultEmailTemplates.feedback;
                    localStorage.setItem('ww_email_templates_v1', JSON.stringify(emailTemplates));
                    if (typeof window.laadEmailTemplatesInAdmin === "function") {
                        window.laadEmailTemplatesInAdmin();
                    }
                }
            }
        }, checkError);

        // Menu Zichtbaarheid Configuratie (voor medewerkers)
        onSnapshot(doc(db, "instellingen", "menu_config"), (snap) => {
            if (snap.exists()) {
                const cloudData = snap.data();
                let cloudMenu = null;
                if (cloudData.configJson) {
                    try { cloudMenu = JSON.parse(cloudData.configJson); } catch(e) {}
                }
                if (!cloudMenu && Array.isArray(cloudData.items)) {
                    cloudMenu = {};
                    cloudData.items.forEach(it => {
                        if (it && it.id) cloudMenu[it.id] = it;
                    });
                }
                if (!cloudMenu && typeof cloudData === 'object') {
                    cloudMenu = cloudData;
                }

                if (cloudMenu && typeof cloudMenu === 'object') {
                    Object.keys(menuConfig).forEach(key => {
                        if (cloudMenu[key] && typeof cloudMenu[key].zichtbaar === 'boolean') {
                            menuConfig[key].zichtbaar = cloudMenu[key].zichtbaar;
                        }
                    });
                    localStorage.setItem('ww_menu_config_v1', JSON.stringify(menuConfig));
                    if (typeof window.pasMenuZichtbaarheidToe === "function") {
                        window.pasMenuZichtbaarheidToe();
                    }
                    if (typeof window.renderMenuBeheerTab === "function") {
                        window.renderMenuBeheerTab();
                    }
                }
            } else {
                if (window.isHuidigeGebruikerBeheerder && window.isHuidigeGebruikerBeheerder() && window.saveMenuConfigToCloud) {
                    window.saveMenuConfigToCloud(menuConfig);
                }
            }
        }, checkError);

        // Realtime E-Learning modules luisteraar
        onSnapshot(collection(db, "elearning"), (snapshot) => {
            if (!snapshot.empty) {
                const cloudCursussen = [];
                snapshot.docs.forEach(d => {
                    const cd = { ...d.data(), _docId: d.id };
                    const idStr = cd.id != null ? String(cd.id) : '';
                    const isDummy102 = idStr === '102' || d.id === '102' ||
                        (cd.titel === "Canva voor onderwijs: Hoe begin je met creëren met Canva?" && (!cd.lessen || cd.lessen.length === 0) && cd.omschrijving === "Ontdek stap voor stap hoe je begint met creëren in Canva voor Onderwijs.");

                    if (isDummy102 || verwijderdeElearning.includes(idStr) || verwijderdeElearning.includes(d.id)) {
                        deleteDoc(d.ref).catch(e => console.warn("Cleanup dummy/verwijderde elearning:", e));
                        return;
                    }
                    if ((!cd.lessen || !Array.isArray(cd.lessen) || cd.lessen.length === 0) && String(cd.id) === '101' && defaultElearningCursussen[0]) {
                        cd.titel = defaultElearningCursussen[0].titel;
                        cd.omschrijving = defaultElearningCursussen[0].omschrijving;
                        cd.keySkills = defaultElearningCursussen[0].keySkills;
                        cd.lessen = JSON.parse(JSON.stringify(defaultElearningCursussen[0].lessen));
                    }
                    cloudCursussen.push(cd);
                });

                const cloudMap = new Map();
                cloudCursussen.forEach(c => {
                    const key = c.id != null ? String(c.id) : (c._docId || '');
                    if (key) cloudMap.set(key, c);
                });

                const _syncingElearningIds = window._syncingElearningIds || (window._syncingElearningIds = new Map());
                const now = Date.now();

                elearningCursussen.forEach(lc => {
                    if (!lc) return;
                    const idStr = lc.id != null ? String(lc.id) : '';
                    if (verwijderdeElearning.includes(idStr) || !idStr || idStr === '102') return;

                    const lastSyncAttempt = _syncingElearningIds.get(idStr) || 0;
                    // Cooldown van 15 seconden om oneindige sync/re-render loops te voorkomen
                    const inCooldown = (now - lastSyncAttempt) < 15000;

                    if (!cloudMap.has(idStr)) {
                        cloudMap.set(idStr, lc);
                    } else {
                        const cloudItem = cloudMap.get(idStr);
                        const localTime = new Date(lc.laatsteUpdate || 0).getTime();
                        const cloudTime = new Date(cloudItem.laatsteUpdate || 0).getTime();

                        if (localTime > (cloudTime + 2000)) {
                            cloudMap.set(idStr, lc);
                        }
                    }
                });

                // Ontdubbel cursussen op titel zodat er nooit dubbele cursuskaarten getoond worden
                const gezieneTitels = new Map();
                const uniekeCursussen = [];
                cloudMap.forEach(c => {
                    const t = (c.titel || '').trim().toLowerCase();
                    if (gezieneTitels.has(t)) {
                        const bestaande = gezieneTitels.get(t);
                        const bestLessen = (bestaande.lessen && Array.isArray(bestaande.lessen)) ? bestaande.lessen.length : 0;
                        const nweLessen = (c.lessen && Array.isArray(c.lessen)) ? c.lessen.length : 0;
                        if (nweLessen > bestLessen) {
                            const idx = uniekeCursussen.indexOf(bestaande);
                            if (idx > -1) uniekeCursussen[idx] = c;
                            gezieneTitels.set(t, c);
                        }
                    } else {
                        gezieneTitels.set(t, c);
                        uniekeCursussen.push(c);
                    }
                });

                elearningCursussen = uniekeCursussen;

                // Voorkom onnodig her-renderen en scherm-knipperen als er geen cursusdata veranderd is
                const newCursussenJson = JSON.stringify(elearningCursussen.map(c => ({ id: c.id, u: c.laatsteUpdate, l: (c.lessen || []).length })));
                if (window._lastElearningSyncHash !== newCursussenJson) {
                    window._lastElearningSyncHash = newCursussenJson;
                    slaDataOp();
                    if (typeof window.renderBeheerdersTabellen === "function") window.renderBeheerdersTabellen();
                    if (typeof window.renderElearningGrid === "function") window.renderElearningGrid();
                    const hubView = document.getElementById('elearningCourseHubView');
                    const isReaderOpen = document.getElementById('canvaReaderModal') && document.getElementById('canvaReaderModal').style.display === 'flex';
                    if (!isReaderOpen && hubView && hubView.style.display !== 'none' && window._huidigeCursus && typeof window.openCourseView === "function") {
                        window.openCourseView(window._huidigeCursus.id);
                    }
                }
            }
        }, checkError);

        // Realtime E-Learning voortgang per individuele medewerker / leerkracht (Microsoft 365)
        const syncGebruikerElearning = (email) => {
            if (!email) return;
            const cleanEmail = email.trim().toLowerCase();
            const veiligId = cleanEmail.replace(/[@.]/g, '_');
            
            onSnapshot(doc(db, "voortgang_elearning", veiligId), (snap) => {
                if (snap.exists()) {
                    const data = snap.data();
                    if (data && typeof data.voortgang === 'object') {
                        elearningProgress = data.voortgang ? { ...data.voortgang } : {};
                        slaGebruikerElearningProgressOp(elearningProgress);
                        
                        if (typeof window.renderElearningGrid === "function") window.renderElearningGrid();
                        const playerModal = document.getElementById('elearningPlayerModal');
                        const isPlayerOpen = playerModal && playerModal.style.display === 'flex';
                        if (!isPlayerOpen && window._huidigeCursus && typeof window.openCourseView === "function") {
                            window.openCourseView(window._huidigeCursus.id);
                        }
                    }
                } else {
                    if (elearningProgress && Object.keys(elearningProgress).length > 0) {
                        window.saveUserElearningProgressToCloud(cleanEmail, elearningProgress);
                    }
                }
            }, (err) => console.warn("E-learning voortgang snapshot fout:", err));
        };

        const ingelogdeEmail = localStorage.getItem('ww_huidige_email');
        if (ingelogdeEmail) syncGebruikerElearning(ingelogdeEmail);
        window._syncGebruikerElearning = syncGebruikerElearning;

        // Beheerders overzicht: Realtime luisteren naar alle medewerkersvoortgang
        window.alleMedewerkersVoortgang = [];
        if (isAdminVoorRes) {
            onSnapshot(collection(db, "voortgang_elearning"), (snapshot) => {
                const list = [];
                snapshot.docs.forEach(d => {
                    const docData = d.data();
                    list.push({ ...docData, _id: d.id });
                });
                window.alleMedewerkersVoortgang = list;
                if (typeof window.renderAdminMedewerkersVoortgang === "function") {
                    window.renderAdminMedewerkersVoortgang();
                }
                if (typeof window.updateLiveCourseHubCounter === "function") {
                    window.updateLiveCourseHubCounter();
                }
            }, checkError);
        }

        // Voortgang realtime ophalen (eigen document voor medewerker)
        const _vEmail = (localStorage.getItem('ww_huidige_email') || '').trim().toLowerCase();
        if (_vEmail) {
            const _vId = _vEmail.replace(/[^a-z0-9]/g, '_');
            onSnapshot(doc(db, "voortgang", _vId), (docSnap) => {
                if (docSnap.exists() && docSnap.data().vinkjes) {
                    localStorage.setItem('ww_vinkjes', docSnap.data().vinkjes);
                    if (typeof window.reproduceerVinkjes === "function") {
                        window.reproduceerVinkjes();
                    }
                }
            }, checkError);
        }
        } // einde startFirestoreListeners

        onAuthStateChanged(fbAuth, async (user) => {
            if (user && user.email && user.email.toLowerCase().endsWith('@wonderwijs.nl')) {
                if (typeof window.ensureDashboardLoaded === 'function') {
                    await window.ensureDashboardLoaded();
                }
                startFirestoreListeners();
            }
        });
        if (fbAuth.currentUser) {
            if (typeof window.ensureDashboardLoaded === 'function') {
                await window.ensureDashboardLoaded();
            }
            startFirestoreListeners();
        }

        // Functie om de e-learning voortgang waterdicht op te slaan per werknemer gekoppeld aan Microsoft account
        window.saveUserElearningProgressToCloud = async function(email, progress, cursusId, lesId, actId, actTitle) {
            const userEmail = (email || localStorage.getItem('ww_huidige_email') || '').trim().toLowerCase();
            if (!userEmail) return;
            const veiligId = userEmail.replace(/[@.]/g, '_');
            const userName = localStorage.getItem('ww_huidige_leerkracht') || 'Leerkracht';
            const userSchool = localStorage.getItem('ww_standaard_school') || 'Wonderwijs';
            const activeProgress = progress || elearningProgress || {};
            const completedKeys = Object.keys(activeProgress).filter(k => activeProgress[k] === true);

            const payload = {
                email: userEmail,
                naam: userName,
                school: userSchool,
                voortgang: activeProgress,
                voltooideActiviteiten: completedKeys,
                aantalVoltooid: completedKeys.length,
                laatsteActiviteit: {
                    cursusId: cursusId || null,
                    lesId: lesId || null,
                    actId: actId || null,
                    titel: actTitle || (window._activePlayerInfo && window._activePlayerInfo.act ? window._activePlayerInfo.act.titel : null),
                    tijdstip: new Date().toISOString()
                },
                laatsteUpdate: new Date().toISOString()
            };

            try {
                await setDoc(doc(db, "voortgang_elearning", veiligId), payload);
            } catch(e) {
                console.warn("Fout bij opslaan voortgang_elearning cloud:", e);
            }
        };

        window.saveMenuConfigToCloud = async function(cfg) {
            localStorage.setItem('ww_menu_config_v1', JSON.stringify(cfg));
            if (!db) return;
            try {
                const items = Object.values(cfg).map(item => ({
                    id: item.id,
                    naam: item.naam,
                    icoon: item.icoon,
                    zichtbaar: item.zichtbaar !== false,
                    vergrendeld: !!item.vergrendeld,
                    beschrijving: item.beschrijving || ''
                }));
                await setDoc(doc(db, "instellingen", "menu_config"), {
                    items: items,
                    configJson: JSON.stringify(cfg),
                    bijgewerktOp: new Date().toISOString()
                });
                console.log("Menu config succesvol opgeslagen in cloud!");
            } catch(err) {
                console.warn("Fout bij opslaan menu_config in cloud:", err);
            }
        };

        // Functie om de voortgang waterdicht op te slaan in Firebase
        window.saveVoortgangToCloud = async function(email, vinkjes) { 
            if (!email) return;
            try {
                const cleanEmail = email.trim().toLowerCase();
                const veiligId = cleanEmail.replace(/[@.]/g, '_');
                await setDoc(doc(db, "voortgang", veiligId), { 
                    email: cleanEmail, 
                    vinkjes: vinkjes,
                    laatsteUpdate: new Date().toISOString()
                }, { merge: true }); 
            } catch(e) {
                console.error("Opslaan voortgang in cloud mislukt:", e);
            }
        };

        // Directe sync functie bij inloggen of openen op een ander device
        window.syncVoortgangVanCloud = async function(email) {
            if (!email) return;
            try {
                const cleanEmail = email.trim().toLowerCase();
                const veiligId = cleanEmail.replace(/[@.]/g, '_');
                const { getDoc } = await import("https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js");
                let snap = await getDoc(doc(db, "voortgang", veiligId));
                if (!snap.exists()) {
                    snap = await getDoc(doc(db, "voortgang", cleanEmail));
                }
                if (snap.exists() && snap.data().vinkjes) {
                    localStorage.setItem('ww_vinkjes', snap.data().vinkjes);
                    if (typeof window.reproduceerVinkjes === "function") {
                        window.reproduceerVinkjes();
                    }
                }
            } catch(err) {
                console.warn("Direct voortgang ophalen:", err);
            }
        };
        
        const withTimeout = (promise, ms = 4000) => Promise.race([
            promise,
            new Promise((_, reject) => setTimeout(() => reject(new Error('Cloud timeout na ' + ms + 'ms')), ms))
        ]);

        // Opslaan Functies
        window.saveMateriaalToCloud = async function(rawId, newData, imgData, pdfsData) {
            try {
                let finalAfbeelding = newData.afbeelding || imgData || defaultImg;

                if (finalAfbeelding && finalAfbeelding.startsWith('data:image')) {
                    // Zorg dat de data URL compact gecomprimeerd is zodat deze ruim binnen Firestore documentlimiet past
                    if (finalAfbeelding.length > 180 * 1024 && typeof window.compressImage === 'function') {
                        try {
                            finalAfbeelding = await window.compressImage(finalAfbeelding, 800, 600, 0.78);
                        } catch(cErr) {
                            console.warn("Compressie waarschuwing:", cErr);
                        }
                    }

                    // Sla direct op in IndexedDB als offline/lokale cache
                    if (typeof AttachmentStore !== 'undefined' && AttachmentStore.setFile) {
                        await AttachmentStore.setFile(`img_${newData.id}`, {
                            id: `img_${newData.id}`,
                            data: finalAfbeelding
                        });
                    }

                    // Probeer optioneel Firebase Storage, maar val veilig terug op gecomprimeerde data URL
                    try {
                        if (typeof ref === 'function' && typeof uploadString === 'function' && typeof getDownloadURL === 'function' && storage) {
                            const imgRef = ref(storage, `afbeeldingen/${newData.id}`);
                            await withTimeout(uploadString(imgRef, finalAfbeelding, 'data_url'), 3000);
                            const downloadUrl = await withTimeout(getDownloadURL(imgRef), 3000);
                            if (downloadUrl) {
                                finalAfbeelding = downloadUrl;
                            }
                        }
                    } catch(imgErr) {
                        // Storage upload faalt (bv. niet geautoriseerd of timeout); gecomprimeerde data URL (30-60KB) is perfect en past direct in Firestore!
                    }
                }

                newData.afbeelding = finalAfbeelding;

                let finalPdfs = [];
                if (pdfsData && Array.isArray(pdfsData)) {
                    for(let i = 0; i < pdfsData.length; i++) {
                        let pdf = pdfsData[i];
                        const fileId = pdf.fileId || `pdf_${newData.id}_${Date.now()}_${i}`;
                        let chunkCount = pdf.totalChunks || 1;

                        if (pdf.data && typeof pdf.data === 'string' && pdf.data.startsWith('data:')) {
                            // 1. Sla altijd op in lokale IndexedDB voor instant weergave
                            if (typeof AttachmentStore !== 'undefined' && AttachmentStore.setFile) {
                                try {
                                    await AttachmentStore.setFile(fileId, {
                                        fileId: fileId,
                                        naam: pdf.naam,
                                        grootte: pdf.grootte || '',
                                        type: pdf.type || 'application/pdf',
                                        data: pdf.data
                                    });
                                } catch(idbErr) {
                                    console.warn("AttachmentStore setFile waarschuwing:", idbErr);
                                }
                            }

                            // 2. Sla op in Firestore chunks (met try-catch zodat eventuele chunk errors hoofdopslag nooit blokkeren)
                            try {
                                const cc = await saveFileToCloudChunks(fileId, pdf.data);
                                if (cc > 0) chunkCount = cc;
                            } catch(chunkErr) {
                                console.warn("saveFileToCloudChunks fout:", chunkErr);
                            }
                        }

                        // Hoofddocument bevat slanke metadata
                        finalPdfs.push({
                            fileId: fileId,
                            naam: pdf.naam,
                            grootte: pdf.grootte || '',
                            type: pdf.type || 'application/pdf',
                            totalChunks: chunkCount
                        });
                    }
                }
                const cloudDoc = { ...newData, afbeelding: finalAfbeelding, pdfs: finalPdfs };
                // Sla document betrouwbaar op zonder vroegtijdige timeout abort
                await setDoc(doc(db, "leskisten", newData.id.toString()), cloudDoc);

                // Haal ID definitief uit tombstones
                verwijderdeMaterialen = verwijderdeMaterialen.filter(vm => vm !== String(newData.id));
                localStorage.setItem('ww_verwijderde_materialen_v1', JSON.stringify(verwijderdeMaterialen));
                
                // Synchroniseer ook direct lokaal geheugen inclusief volledige bestanden
                const idx = leskisten.findIndex(k => String(k.id) === String(newData.id));
                if (idx > -1) {
                    leskisten[idx] = { ...leskisten[idx], ...newData, afbeelding: finalAfbeelding, pdfs: pdfsData };
                } else {
                    leskisten.push({ ...newData, afbeelding: finalAfbeelding, pdfs: pdfsData });
                }
                leskisten.sort((a, b) => (a.naam || '').localeCompare((b.naam || ''), 'nl', { sensitivity: 'base', numeric: true }));
                slaDataOp();
                if (window.renderReserveringsGrid) window.renderReserveringsGrid();
                if (window.renderBeheerdersTabellen) window.renderBeheerdersTabellen();
            } catch(e) { console.error("Cloud Opslag Mislukt:", e); }
        };

        window.saveMeldingToCloud = async function(newData) {
            try {
                if(newData.foto && newData.foto.startsWith('data:image')) {
                    try {
                        const imgRef = ref(storage, `schades/${newData.id}`);
                        await withTimeout(uploadString(imgRef, newData.foto, 'data_url'), 4000);
                        newData.foto = await withTimeout(getDownloadURL(imgRef), 4000);
                    } catch(err) {
                        console.warn("Melding foto upload timeout:", err);
                    }
                }
                await withTimeout(setDoc(doc(db, "meldingen", newData.id.toString()), newData), 5000);
            } catch(e) { console.error("Opslaan Melding Mislukt:", e); }
        };

        window.saveLesideeToCloud = async function(newData) {
            try {
                if (newData.bestanden && Array.isArray(newData.bestanden) && typeof ref === 'function' && typeof uploadString === 'function') {
                    let finalFiles = [];
                    for (let i = 0; i < newData.bestanden.length; i++) {
                        let f = newData.bestanden[i];
                        if (f.data && f.data.startsWith('data:')) {
                            try {
                                const safeExt = (f.naam && f.naam.includes('.')) ? f.naam.split('.').pop() : 'bin';
                                const fileRef = ref(storage, `lesideeen_bestanden/${newData.id}_${Date.now()}_${i}.${safeExt}`);
                                await withTimeout(uploadString(fileRef, f.data, 'data_url'), 4000);
                                const dlUrl = await withTimeout(getDownloadURL(fileRef), 4000);
                                finalFiles.push({ naam: f.naam, grootte: f.grootte, type: f.type, data: dlUrl });
                            } catch(upErr) {
                                console.warn("Storage upload fallback naar DataURL:", upErr);
                                finalFiles.push(f);
                            }
                        } else {
                            finalFiles.push(f);
                        }
                    }
                    newData.bestanden = finalFiles;
                }
                await withTimeout(setDoc(doc(db, "lesideeen", newData.id.toString()), newData), 5000);
            } catch(e) {
                console.error("Opslaan Lesidee Cloud Mislukt:", e);
            }
        };
        window.deleteLesideeFromCloud = async function(id) { await deleteDoc(doc(db, "lesideeen", id.toString())); };
        
        window.saveElearningToCloud = async function(cursusData) {
            if (!db) return;
            try {
                let finalThumb = cursusData.thumbnail || 'Verwonderlab.jpg';
                if (finalThumb && finalThumb.startsWith('data:image') && typeof window.compressImage === 'function') {
                    try {
                        finalThumb = await window.compressImage(finalThumb, 500, 375, 0.65);
                    } catch(e) {}
                }

                // Belangrijk: Firestore documenten hebben een harde limiet van 1.048.576 bytes (1MB).
                // Comprimeer alle afbeeldingen in de lessen direct met canvas zodat ze compact (~25KB-35KB) zijn.
                const lessenKopie = JSON.parse(JSON.stringify(cursusData.lessen || []));
                for (let l = 0; l < lessenKopie.length; l++) {
                    const les = lessenKopie[l];
                    if (les && Array.isArray(les.activiteiten)) {
                        for (let a = 0; a < les.activiteiten.length; a++) {
                            const act = les.activiteiten[a];
                            if (act && act.inhoudHtml && act.inhoudHtml.includes('data:image/')) {
                                try {
                                    const parser = new DOMParser();
                                    const docH = parser.parseFromString(act.inhoudHtml, 'text/html');
                                    const imgs = docH.querySelectorAll('img');
                                    for (let m = 0; m < imgs.length; m++) {
                                        const imgEl = imgs[m];
                                        const src = imgEl.getAttribute('src');
                                        if (src && src.startsWith('data:image/')) {
                                            let compSrc = src;
                                            if (typeof window.compressImage === 'function') {
                                                try {
                                                    // Behoud hoge resolutie (1440px) en 0.82 kwaliteit voor haarscherpe leesbare Canva screenshots
                                                    compSrc = await window.compressImage(src, 1440, 1080, 0.82);
                                                } catch(ce) {}
                                            }
                                            imgEl.setAttribute('src', compSrc);
                                        }
                                    }
                                    act.inhoudHtml = docH.body.innerHTML;
                                } catch(parseErr) {
                                    console.warn("Fout bij optimaliseren afbeeldingen in les:", parseErr);
                                }
                            }
                        }
                    }
                }

                let docData = { 
                    ...cursusData, 
                    thumbnail: finalThumb, 
                    lessen: lessenKopie,
                    laatsteUpdate: new Date().toISOString()
                };

                let docBytes = new TextEncoder().encode(JSON.stringify(docData)).length;

                // Als het document met haarscherpe afbeeldingen de Firestore 1MB grens nadert (> 800KB):
                // Verlaag NIET de kwaliteit, maar splits afbeeldingen automatisch af naar 'elearning_media' in Firestore!
                // Hierdoor blijven screenshots 100% scherp en blijft het hoofddocument veilig onder 100KB.
                if (docBytes > 800000) {
                    for (let l = 0; l < lessenKopie.length; l++) {
                        const les = lessenKopie[l];
                        if (les && Array.isArray(les.activiteiten)) {
                            for (let a = 0; a < les.activiteiten.length; a++) {
                                const act = les.activiteiten[a];
                                if (act && act.inhoudHtml && act.inhoudHtml.includes('data:image/')) {
                                    try {
                                        const parser = new DOMParser();
                                        const docH = parser.parseFromString(act.inhoudHtml, 'text/html');
                                        const imgs = docH.querySelectorAll('img');
                                        for (let m = 0; m < imgs.length; m++) {
                                            const imgEl = imgs[m];
                                            const src = imgEl.getAttribute('src');
                                            if (src && src.startsWith('data:image/')) {
                                                const mediaId = `elm_${cursusData.id}_${l}_${a}_${m}`;
                                                try {
                                                    await withTimeout(setDoc(doc(db, "elearning_media", mediaId), {
                                                        id: mediaId,
                                                        cursusId: String(cursusData.id),
                                                        data: src,
                                                        aangemaakt: new Date().toISOString()
                                                    }), 6000);
                                                    if (typeof AttachmentStore !== 'undefined' && AttachmentStore.setFile) {
                                                        AttachmentStore.setFile(mediaId, { id: mediaId, data: src });
                                                    }
                                                    imgEl.setAttribute('src', `elearning-media:${mediaId}`);
                                                    imgEl.setAttribute('data-media-id', mediaId);
                                                } catch(mediaErr) {
                                                    console.warn("Fout bij offloaden elearning media:", mediaErr);
                                                }
                                            }
                                        }
                                        act.inhoudHtml = docH.body.innerHTML;
                                    } catch(e) {}
                                }
                            }
                        }
                    }
                    docData.lessen = lessenKopie;
                }

                await withTimeout(setDoc(doc(db, "elearning", cursusData.id.toString()), docData), 10000);
                verwijderdeElearning = verwijderdeElearning.filter(v => v !== String(cursusData.id));
                localStorage.setItem('ww_verwijderde_elearning_v1', JSON.stringify(verwijderdeElearning));

                // Werk lokale kopie en localStorage bij
                cursusData.lessen = lessenKopie;
                const cIdx = (elearningCursussen || []).findIndex(c => String(c.id) === String(cursusData.id));
                if (cIdx > -1) {
                    elearningCursussen[cIdx] = { ...elearningCursussen[cIdx], ...cursusData };
                    slaDataOp();
                }
            } catch(err) {
                console.error("Fout bij opslaan elearning in cloud:", err);
                throw err;
            }
        };

        window.deleteElearningFromCloud = async function(id) {
            if (!db) return;
            try {
                await deleteDoc(doc(db, "elearning", id.toString())).catch(() => {});
            } catch(err) {
                console.warn("Fout bij verwijderen elearning uit cloud:", err);
            }
        };
        window.deleteMateriaalFromCloud = async function(id, docId, targetKist) {
            if (!db) return;
            try {
                const idStr = id != null ? id.toString() : '';
                if (idStr) await deleteDoc(doc(db, "leskisten", idStr)).catch(() => {});
                if (docId && docId !== idStr) await deleteDoc(doc(db, "leskisten", docId)).catch(() => {});
                
                const snap = await getDocs(collection(db, "leskisten"));
                snap.forEach(d => {
                    const data = d.data();
                    const matchesId = data.id == id || String(data.id) === idStr || d.id === idStr || (docId && d.id === docId);
                    if (matchesId) {
                        deleteDoc(d.ref).catch(e => console.warn("Firestore deleteDoc leskist fout:", e));
                    }
                });
            } catch(e) {
                console.warn("Fout bij deleteMateriaalFromCloud:", e);
            }
        };
        window.syncVerwijderdeItemsToCloud = async function() {
            if (!db) return;
            try {
                // Synchroniseer uitsluitend echte IDs (nooit namen van materialen)
                const schoneMaterialen = Array.from(new Set(verwijderdeMaterialen))
                    .map(s => String(s).trim())
                    .filter(s => /^\d+$/.test(s) || (/^[a-zA-Z0-9_-]{12,40}$/.test(s) && !s.includes(' ')));

                await setDoc(doc(db, "instellingen", "verwijderde_items"), {
                    verwijderdeReserveringen: Array.from(new Set(verwijderdeReserveringen)),
                    verwijderdePeriodes: Array.from(new Set(verwijderdePeriodes)),
                    verwijderdeMaterialen: schoneMaterialen,
                    laatstBijgewerkt: new Date().toISOString()
                }, { merge: true });
            } catch(e) {
                console.warn("Fout bij synchroniseren van verwijderde items naar Firestore:", e);
            }
        };
        window.savePeriodeToCloud = async function(newData) { await setDoc(doc(db, "periodes", newData.id.toString()), newData); };
        window.deletePeriodeFromCloud = async function(id, docId, pNum) {
            if (!db) return;
            try {
                const idStr = id != null ? id.toString() : '';
                if (idStr) await deleteDoc(doc(db, "periodes", idStr)).catch(() => {});
                if (docId && docId !== idStr) await deleteDoc(doc(db, "periodes", docId)).catch(() => {});
                if (pNum && String(pNum) !== idStr) await deleteDoc(doc(db, "periodes", String(pNum))).catch(() => {});
                
                const snap = await getDocs(collection(db, "periodes"));
                snap.forEach(d => {
                    const data = d.data();
                    const docPNum = window.getPeriodeNummer(data);
                    if (data.id == id || String(data.id) === idStr || d.id === idStr || (docId && d.id === docId) || (pNum && docPNum === pNum)) {
                        deleteDoc(d.ref).catch(() => {});
                    }
                });
            } catch(e) {
                console.warn("Fout bij deletePeriodeFromCloud:", e);
            }
        };
        window.saveSchoolToCloud = async function(newData) { await setDoc(doc(db, "scholen", newData.id.toString()), newData); };
        window.deleteSchoolFromCloud = async function(id) { await deleteDoc(doc(db, "scholen", id.toString())); };
        window.saveBeheerderToCloud = async function(newData) {
            const docKey = (newData.email || newData.id.toString()).toLowerCase().trim();
            await setDoc(doc(db, "beheerders", docKey), newData);
        };
        window.deleteBeheerderFromCloud = async function(id, email) {
            try { await deleteDoc(doc(db, "beheerders", id.toString())); } catch(e) {}
            if (email) { try { await deleteDoc(doc(db, "beheerders", email.toLowerCase().trim())); } catch(e) {} }
        };
        function toFirestoreRestValue(val) {
            if (val === null || val === undefined) return { nullValue: null };
            if (typeof val === 'boolean') return { booleanValue: val };
            if (typeof val === 'number') return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
            if (typeof val === 'string') return { stringValue: val };
            if (Array.isArray(val)) return { arrayValue: { values: val.map(toFirestoreRestValue) } };
            if (typeof val === 'object') {
                const fields = {};
                Object.keys(val).forEach(k => {
                    if (val[k] !== undefined) fields[k] = toFirestoreRestValue(val[k]);
                });
                return { mapValue: { fields } };
            }
            return { stringValue: String(val) };
        }

        async function saveDocViaRestFallback(collectionName, docId, dataObj, mergeFields = null) {
            if (!fbAuth || !fbAuth.currentUser) {
                throw new Error("Je bent niet ingelogd bij Firebase.");
            }
            const idToken = await fbAuth.currentUser.getIdToken();
            const fields = {};
            const maskParams = [];
            Object.keys(dataObj).forEach(k => {
                if (dataObj[k] !== undefined) {
                    fields[k] = toFirestoreRestValue(dataObj[k]);
                    if (mergeFields) maskParams.push(`updateMask.fieldPaths=${encodeURIComponent(k)}`);
                }
            });
            const queryStr = maskParams.length ? `?${maskParams.join('&')}` : '';
            const url = `https://firestore.googleapis.com/v1/projects/verwonderlab-portaal/databases/(default)/documents/${encodeURIComponent(collectionName)}/${encodeURIComponent(String(docId))}${queryStr}`;
            const resp = await fetch(url, {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${idToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ fields })
            });
            if (!resp.ok) {
                const errText = await resp.text().catch(() => '');
                throw new Error(`Firestore HTTP ${resp.status}: ${errText.slice(0, 150)}`);
            }
        }

        window.addReserveringToCloud = async function(newData) {
            if (!fbAuth || !fbAuth.currentUser) {
                throw new Error("Je bent niet meer ingelogd bij Firebase. Ververs de pagina of log opnieuw in.");
            }
            const payload = {
                ...newData,
                aanvragerEmail: (newData.aanvragerEmail || '').trim().toLowerCase()
            };
            Object.keys(payload).forEach(k => {
                if (payload[k] === undefined) delete payload[k];
            });
            const bezettingPayload = {
                id: payload.id,
                kist: payload.kist || '',
                kistId: payload.kistId || null,
                periodeId: payload.periodeId || null,
                status: payload.status || 'In afwachting'
            };
            // Directe HTTPS REST-call (~150ms) zodat de SDK write-queue nooit blijft hangen
            await withTimeout(saveDocViaRestFallback("reserveringen", payload.id.toString(), payload), 6000);
            withTimeout(saveDocViaRestFallback("bezetting", payload.id.toString(), bezettingPayload), 5000).catch(() => {});
        };
        window.updateChecklistInCloud = async function(id, dataObj) {
            await withTimeout(saveDocViaRestFallback("reserveringen", id.toString(), dataObj, true), 6000);
            const bezPatch = {};
            if (dataObj && typeof dataObj.status === 'string') bezPatch.status = dataObj.status;
            if (dataObj && typeof dataObj.kist === 'string') bezPatch.kist = dataObj.kist;
            if (dataObj && dataObj.kistId !== undefined) bezPatch.kistId = dataObj.kistId;
            if (Object.keys(bezPatch).length > 0) {
                withTimeout(saveDocViaRestFallback("bezetting", id.toString(), bezPatch, true), 5000).catch(() => {});
            }
        };
        window.deleteReserveringFromCloud = async function(id, docId, targetRes) {
            if (!db) return;
            try {
                const idStr = id != null ? id.toString() : '';
                if (idStr) {
                    await deleteDoc(doc(db, "reserveringen", idStr)).catch(() => {});
                    await deleteDoc(doc(db, "bezetting", idStr)).catch(() => {});
                }
                if (docId && docId !== idStr) {
                    await deleteDoc(doc(db, "reserveringen", docId)).catch(() => {});
                    await deleteDoc(doc(db, "bezetting", docId)).catch(() => {});
                }
                
                const snap = await getDocs(collection(db, "reserveringen"));
                snap.forEach(d => {
                    const data = d.data();
                    const matchesId = data.id == id || String(data.id) === idStr || d.id === idStr || (docId && d.id === docId);
                    const isTestDoc = data.id == 5014 || (data.leerkracht === 'Test' && data.aanvragerEmail === 'JHendriks@wonderwijs.nl');
                    const matchesTarget = targetRes && targetRes.leerkracht && data.leerkracht === targetRes.leerkracht && data.kist === targetRes.kist && data.periodeId == targetRes.periodeId;
                    if (matchesId || isTestDoc || matchesTarget) {
                        deleteDoc(d.ref).catch(e => console.warn("Firestore deleteDoc fout:", e));
                    }
                });
            } catch(e) {
                console.warn("Fout bij deleteReserveringFromCloud:", e);
            }
        };
        window.deleteMeldingFromCloud = async function(id) { await deleteDoc(doc(db, "meldingen", id.toString())); };
        window.updateMeldingStatusInCloud = async function(id, status) { await setDoc(doc(db, "meldingen", id.toString()), {status: status}, {merge: true}); };
        window.saveFeedbackToCloud = async function(newData) { await setDoc(doc(db, "feedback", newData.id.toString()), newData); };
        window.saveFeedbackConfigToCloud = async function(cfg) { await setDoc(doc(db, "instellingen", "feedback_config"), cfg, { merge: true }); };
        window.saveEmailTemplatesToCloud = async function(tpl) { await setDoc(doc(db, "instellingen", "email_templates"), tpl, { merge: true }); };
        window.saveUserPreferenceToCloud = async function(email, schoolNaam) {
            if (!db || !email) return;
            try {
                const veiligEmail = email.toLowerCase().replace(/[^a-zA-Z0-9]/g, "_");
                await setDoc(doc(db, "gebruikers", veiligEmail), {
                    email: email,
                    standaardSchool: schoolNaam,
                    gewijzigdOp: new Date().toISOString()
                }, { merge: true });
            } catch(e) {
                console.warn("Fout bij opslaan schoolvoorkeur in cloud:", e);
            }
        };
        window.getUserPreferenceFromCloud = async function(email) {
            if (!db || !email) return null;
            try {
                const veiligEmail = email.toLowerCase().replace(/[^a-zA-Z0-9]/g, "_");
                const snap = await getDoc(doc(db, "gebruikers", veiligEmail));
                if (snap.exists() && snap.data().standaardSchool) {
                    return snap.data().standaardSchool;
                }
            } catch(e) {
                console.warn("Fout bij ophalen schoolvoorkeur uit cloud:", e);
            }
            return null;
        };

    } catch (error) { 
        console.error("Firebase module overgeslagen. Lokaal actief."); 
    }
})();

// ==========================================
// 3. MICROSOFT 365 SSO AUTHENTICATIE & VEILIGHEID
// ==========================================
window.toonEmailLogin = function() {
    if (typeof window.controleerSSOAuthenticatie === "function") {
        window.controleerSSOAuthenticatie();
    }
};

window.checkLeerkrachtLogin = function() {
    let huidigeNaam = localStorage.getItem('ww_huidige_leerkracht');
    let huidigeEmail = localStorage.getItem('ww_huidige_email');

    const vereistDomein = (window.AUTH_CONFIG && window.AUTH_CONFIG.allowedDomain) ? window.AUTH_CONFIG.allowedDomain.toLowerCase() : "@wonderwijs.nl";

    // Strikte controle: Moet ingelogd zijn én het e-mailadres moet eindigen op @wonderwijs.nl
    if (!huidigeEmail || !huidigeEmail.toLowerCase().endsWith(vereistDomein)) {
        localStorage.removeItem('ww_huidige_leerkracht');
        localStorage.removeItem('ww_huidige_email');
        if (typeof window.controleerSSOAuthenticatie === "function") {
            window.controleerSSOAuthenticatie();
        }
        return; 
    }

    // Gebruiker is geauthenticeerd via Microsoft SSO (@wonderwijs.nl):
    const mainApp = document.querySelector('.dashboard-container') || document.getElementById('mainApp');
    if (mainApp) {
        mainApp.style.removeProperty('display');
        mainApp.style.opacity = '1';
        mainApp.style.visibility = 'visible';
    }
    const loginOverlay = document.getElementById('wwSsoLoginOverlay');
    if (loginOverlay) {
        loginOverlay.style.display = 'none';
    }

    setTimeout(() => {
        const pageTitle = document.getElementById('pageTitle');
        if (pageTitle) pageTitle.innerText = 'Welkom, ' + huidigeNaam + '!';
        const userEmailSubtitle = document.getElementById('userEmailSubtitle');
        if (userEmailSubtitle) {
            userEmailSubtitle.innerHTML = `<span style="display: inline-flex; align-items: center; gap: 4px; color: #64748b;">✉️ ${huidigeEmail}</span>`;
        }

        // Werk ook de gebruikersbadge in de zijbalk bij
        if (typeof window.updateSidebarUserProfile === "function") {
            window.updateSidebarUserProfile();
        }

        // Check Beheerdersrechten & werk admin-knoppen bij
        const isBeheerder = beheerdersLijst.some(b => b.email && b.email.toLowerCase() === huidigeEmail.toLowerCase());
        if (typeof window.updateAdminButtonVisibility === "function") {
            window.updateAdminButtonVisibility();
        } else {
            const adminBtn = document.getElementById('adminLoginBtn');
            if (adminBtn) adminBtn.style.display = isBeheerder ? 'inline-block' : 'none';
        }

        // Standaard school synchroniseren vanuit de cloud als nog niet lokaal bekend
        if (!localStorage.getItem('ww_standaard_school') && huidigeEmail && typeof window.getUserPreferenceFromCloud === "function") {
            window.getUserPreferenceFromCloud(huidigeEmail).then(school => {
                if (school) {
                    localStorage.setItem('ww_standaard_school', school);
                    if (typeof window.laadProfielPagina === "function") window.laadProfielPagina();
                }
            });
        }

        const leerlijnBadge = document.getElementById('leerlijnAccountBadge');
        if (leerlijnBadge && huidigeEmail) {
            leerlijnBadge.innerHTML = `👤 Voortgang gekoppeld aan: <strong>${huidigeEmail}</strong>`;
        }
        if (typeof window.syncVoortgangVanCloud === "function") {
            window.syncVoortgangVanCloud(huidigeEmail);
        }

        // Inladen van alle lijsten nu we geautoriseerd zijn
        if (typeof window.renderReserveringsGrid === "function") window.renderReserveringsGrid();
        if (typeof window.renderLesideeenGrid === "function") window.renderLesideeenGrid();
        if (typeof window.updateKalenderEnLijst === "function") window.updateKalenderEnLijst();
        if (typeof window.renderMijnReserveringen === "function") window.renderMijnReserveringen();
        if (typeof window.reproduceerVinkjes === "function") window.reproduceerVinkjes();
        if (typeof window.updateAftelkalender === "function") window.updateAftelkalender();
        if (typeof window.toonWillekeurigeTip === "function") window.toonWillekeurigeTip();

        if (sessionStorage.getItem('ww_open_admin') === 'true' && isBeheerder) {
            sessionStorage.removeItem('ww_open_admin');
            if (typeof window.checkAdminPassword === "function") {
                window.checkAdminPassword();
            }
        }
    }, 200);
};

// Universele functie om het e-mailadres en de naam van de leerkracht in het zijmenu te tonen
window.updateSidebarUserProfile = function() {
    const bottomMenu = document.querySelector('.bottom-menu');
    if (!bottomMenu) return;

    let huidigeNaam = localStorage.getItem('ww_huidige_leerkracht');
    let huidigeEmail = localStorage.getItem('ww_huidige_email');
    if (!huidigeNaam && !huidigeEmail) return;

    let userBadge = document.getElementById('sidebarUserProfileBadge');
    if (!userBadge) {
        userBadge = document.createElement('div');
        userBadge.id = 'sidebarUserProfileBadge';
        userBadge.style.cssText = `
            padding: 10px 12px;
            margin-bottom: 12px;
            background: rgba(140, 198, 63, 0.12);
            border: 1px solid rgba(140, 198, 63, 0.25);
            border-radius: 8px;
            display: flex;
            flex-direction: column;
            gap: 2px;
            overflow: hidden;
        `;
        const label = bottomMenu.querySelector('.menu-label');
        if (label && label.nextSibling) {
            bottomMenu.insertBefore(userBadge, label.nextSibling);
        } else {
            bottomMenu.prepend(userBadge);
        }
    }

    userBadge.innerHTML = `
        <div style="font-weight: 700; font-size: 13px; color: #1e293b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${huidigeNaam}">${huidigeNaam || 'Leerkracht'}</div>
        <div style="font-size: 11px; color: #64748b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${huidigeEmail}">✉️ ${huidigeEmail || ''}</div>
    `;
};

// Universele controle of de huidige gebruiker een beheerder is
window.isCurrentAdmin = function() {
    const huidigeEmail = (localStorage.getItem('ww_huidige_email') || '').toLowerCase().trim();
    if (huidigeEmail && ['d.hollink@wonderwijs.nl', 'verwonderlab@wonderwijs.nl'].includes(huidigeEmail)) {
        return true;
    }
    if (huidigeEmail && Array.isArray(beheerdersLijst) && beheerdersLijst.some(b => b.email && b.email.toLowerCase().trim() === huidigeEmail)) {
        return true;
    }
    const beheerdersView = document.getElementById("beheerdersView");
    if (beheerdersView && beheerdersView.style.display !== "none") {
        return true;
    }
    return false;
};
window.isHuidigeGebruikerBeheerder = window.isCurrentAdmin;

// Universele zichtbaarheidscontrole voor de Admin knop (alleen voor geverifieerde beheerders)
window.updateAdminButtonVisibility = function() {
    const isBeheerder = window.isCurrentAdmin();

    // Alle admin login knoppen op de huidige pagina
    const adminButtons = document.querySelectorAll('#adminLoginBtn, .pill-btn.admin');
    if (adminButtons.length > 0) {
        adminButtons.forEach(btn => {
            btn.style.display = isBeheerder ? 'inline-flex' : 'none';
            btn.onclick = () => window.checkAdminPassword();
        });
    } else if (isBeheerder) {
        // Indien op deze pagina nog geen knop staat, voeg hem direct toe in de top-actions of top-bar
        const container = document.querySelector('.top-actions') || document.querySelector('.top-bar');
        if (container) {
            const btn = document.createElement('button');
            btn.id = 'adminLoginBtn';
            btn.className = 'pill-btn admin';
            btn.innerHTML = '<span>⚙️</span> Admin';
            btn.style.display = 'inline-flex';
            btn.onclick = () => window.checkAdminPassword();
            container.appendChild(btn);
        }
    } else {
        // Verwijder beheerders-DOM volledig voor normale gebruikers (geen security by obscurity)
        const bv = document.getElementById('beheerdersView');
        if (bv && bv.parentNode) {
            if (!window._detachedBeheerdersView) window._detachedBeheerdersView = bv;
            bv.parentNode.removeChild(bv);
        }
    }
};

// Global functies voor beheerdersmodus (zonder wachtwoord, Microsoft SSO geautoriseerd)
window.checkAdminPassword = async function() {
    if (typeof window.isHuidigeGebruikerBeheerder === 'function' && !window.isHuidigeGebruikerBeheerder()) {
        alert("⛔ Geen toegang: alleen geautoriseerde beheerders mogen het beheerdersdashboard openen.");
        return;
    }
    const leerkrachtView = document.getElementById("leerkrachtView");
    const mountEl = document.getElementById("beheerdersViewMount");
    let beheerdersView = document.getElementById("beheerdersView");

    // Als we niet op het dashboard (index.html) zitten, navigeer naar index.html en open admin
    if (!beheerdersView && !mountEl) {
        sessionStorage.setItem('ww_open_admin', 'true');
        window.location.href = '/';
        return;
    }

    // Laad beheerderspaneel-HTML pas dynamisch nadat admin-rechten zijn bevestigd
    if (!beheerdersView && mountEl) {
        try {
            const resp = await fetch('admin-panel.html?v=20261214D');
            if (!resp.ok) throw new Error('Kan beheerderspaneel niet laden.');
            mountEl.innerHTML = await resp.text();
            beheerdersView = document.getElementById("beheerdersView");
        } catch (err) {
            console.error("Fout bij laden admin-panel:", err);
            alert("❌ Kan het beheerderspaneel nu niet laden. Ververs de pagina en probeer opnieuw.");
            return;
        }
    }

    if (!beheerdersView) return;
    if (leerkrachtView) leerkrachtView.style.display = "none";
    beheerdersView.style.display = "block";
    if (typeof window.renderBeheerdersTabellen === "function") window.renderBeheerdersTabellen();
    if (typeof window.laadEmailTemplatesInAdmin === "function") window.laadEmailTemplatesInAdmin();
    if (typeof window.renderMenuBeheerTab === "function") window.renderMenuBeheerTab();

    const adminBtn = document.getElementById("adminLoginBtn");
    const adminLogoutBtn = document.getElementById("adminLogoutBtn");
    const pageTitle = document.getElementById("pageTitle");
    const userEmailSubtitle = document.getElementById("userEmailSubtitle");

    if (adminBtn) adminBtn.style.display = "none";
    if (adminLogoutBtn) adminLogoutBtn.style.display = "inline-block";
    if (pageTitle) pageTitle.innerText = "Beheerders Dashboard";
    if (userEmailSubtitle) {
        let huidigeEmail = localStorage.getItem('ww_huidige_email') || "";
        userEmailSubtitle.innerHTML = `<span style="display: inline-flex; align-items: center; gap: 4px; color: #8CC63F; font-weight: 600;">🛡️ Beheerdersmodus &bull; Ingelogd als: ${escapeHtml(huidigeEmail)}</span>`;
    }
};

window.logoutAdmin = function() {
    const leerkrachtView = document.getElementById("leerkrachtView");
    const beheerdersView = document.getElementById("beheerdersView");
    const adminBtn = document.getElementById("adminLoginBtn");
    const adminLogoutBtn = document.getElementById("adminLogoutBtn");
    const pageTitle = document.getElementById("pageTitle");
    const userEmailSubtitle = document.getElementById("userEmailSubtitle");

    if (leerkrachtView) leerkrachtView.style.display = "";
    if (beheerdersView) beheerdersView.style.display = "none";
    if (adminBtn) adminBtn.style.display = "inline-block";
    if (adminLogoutBtn) adminLogoutBtn.style.display = "none";

    let huidigeNaam = localStorage.getItem('ww_huidige_leerkracht') || "Gastdocent";
    let huidigeEmail = localStorage.getItem('ww_huidige_email') || "";
    if (pageTitle) pageTitle.innerText = "Welkom, " + huidigeNaam + "!";
    if (userEmailSubtitle) {
        userEmailSubtitle.innerHTML = `<span style="display: inline-flex; align-items: center; gap: 4px; color: #64748b;">✉️ ${huidigeEmail}</span>`;
    }
};

window.saveMenuConfigToCloud = async function(newConfig) {
    localStorage.setItem('ww_menu_config_v1', JSON.stringify(newConfig));
    const fdb = (typeof db !== 'undefined' && db) ? db : window.firestoreDb;
    const fdoc = (typeof doc !== 'undefined' && doc) ? doc : window.firestoreDoc;
    const fsetDoc = (typeof setDoc !== 'undefined' && setDoc) ? setDoc : window.firestoreSetDoc;
    if (!fdb || !fdoc || !fsetDoc) return;
    try {
        const items = Object.values(newConfig).map(item => ({
            id: item.id,
            naam: item.naam,
            icoon: item.icoon,
            zichtbaar: item.zichtbaar !== false,
            vergrendeld: !!item.vergrendeld,
            beschrijving: item.beschrijving || ''
        }));
        await fsetDoc(fdoc(fdb, "instellingen", "menu_config"), {
            items: items,
            configJson: JSON.stringify(newConfig),
            bijgewerktOp: new Date().toISOString()
        });
        console.log("Menu config succesvol gesynchroniseerd in cloud!");
    } catch(err) {
        console.warn("Fout bij opslaan menu config in cloud:", err);
    }
};

window.saveUserElearningProgressToCloud = async function(email, progress, cursusId, lesId, actId, actTitle) {
    const userEmail = (email || localStorage.getItem('ww_huidige_email') || '').trim().toLowerCase();
    if (!userEmail) return;
    const veiligId = userEmail.replace(/[@.]/g, '_');
    const userName = localStorage.getItem('ww_huidige_leerkracht') || 'Leerkracht';
    const userSchool = localStorage.getItem('ww_standaard_school') || 'Wonderwijs';
    const activeProgress = progress || elearningProgress || {};
    const completedKeys = Object.keys(activeProgress).filter(k => activeProgress[k] === true);

    const fdb = (typeof db !== 'undefined' && db) ? db : window.firestoreDb;
    const fdoc = (typeof doc !== 'undefined' && doc) ? doc : window.firestoreDoc;
    const fsetDoc = (typeof setDoc !== 'undefined' && setDoc) ? setDoc : window.firestoreSetDoc;
    if (!fdb || !fdoc || !fsetDoc) return;

    const payload = {
        email: userEmail,
        naam: userName,
        school: userSchool,
        voortgang: activeProgress,
        voltooideActiviteiten: completedKeys,
        aantalVoltooid: completedKeys.length,
        laatsteActiviteit: {
            cursusId: cursusId || null,
            lesId: lesId || null,
            actId: actId || null,
            titel: actTitle || (window._activePlayerInfo && window._activePlayerInfo.act ? window._activePlayerInfo.act.titel : null),
            tijdstip: new Date().toISOString()
        },
        laatsteUpdate: new Date().toISOString()
    };

    try {
        await fsetDoc(fdoc(fdb, "voortgang_elearning", veiligId), payload, { merge: true });
    } catch(e) {
        console.warn("Fout bij opslaan voortgang_elearning cloud:", e);
    }
};

window.pasMenuZichtbaarheidToe = function() {
    // Menu-zichtbaarheid functie is conform verzoek uitgeschakeld: alle menu-items zijn altijd zichtbaar
    document.querySelectorAll('.badge-menu-hidden').forEach(b => b.remove());
    document.querySelectorAll('.sidebar .menu .menu-item, .bottom-nav-item').forEach(el => {
        el.style.removeProperty('display');
        el.style.removeProperty('opacity');
    });
};

window.toggleMenuZichtbaarheid = async function(pageId) {
    // Uitgeschakeld conform gebruikersverzoek
};

window.renderMenuBeheerTab = function() {
    // Uitgeschakeld conform gebruikersverzoek
};

window.initMobileNavigation = function() {
    // 1. Verwijder eventuele oude menu-knoppen (overbodig door vaste navigatiebalk)
    const existingToggle = document.getElementById('mobileMenuToggleBtn');
    if (existingToggle) existingToggle.remove();

    // 2. Zorg voor de vaste Mobile Bottom Navigation bar (zwevend dock) onderin het scherm
    let bottomNav = document.getElementById('mobileBottomNav');
    if (!bottomNav) {
        bottomNav = document.createElement('nav');
        bottomNav.id = 'mobileBottomNav';
        bottomNav.className = 'mobile-bottom-nav';
        
        const path = window.location.pathname.toLowerCase();
        const isDashboard = path.endsWith('/') || path.endsWith('/') || path === '';
        const isReserveren = path.endsWith('/reserveren');
        const isElearning = path.endsWith('/elearning');
        const isLesideeen = path.endsWith('/lesideeen');
        const isLeerlijnen = path.endsWith('/leerlijnen');
        const isHandreiking = path.endsWith('/handreiking');
        const isProfiel = path.endsWith('/profiel');

        bottomNav.innerHTML = `
            <a href="/" class="bottom-nav-item ${isDashboard ? 'active' : ''}">
                <span class="nav-icon">🏠</span>
                <span class="nav-label">Home</span>
            </a>
            <a href="/reserveren" class="bottom-nav-item ${isReserveren ? 'active' : ''}">
                <span class="nav-icon">📅</span>
                <span class="nav-label">Reserveren</span>
            </a>
            <a href="/elearning" class="bottom-nav-item ${isElearning ? 'active' : ''}">
                <span class="nav-icon">🎓</span>
                <span class="nav-label">E-Learning</span>
            </a>
            <a href="/leerlijnen" class="bottom-nav-item ${isLeerlijnen ? 'active' : ''}">
                <span class="nav-icon">🎯</span>
                <span class="nav-label">Leerlijnen</span>
            </a>
            <a href="/lesideeen" class="bottom-nav-item ${isLesideeen ? 'active' : ''}">
                <span class="nav-icon">💡</span>
                <span class="nav-label">Lesideeën</span>
            </a>
            <a href="/profiel" class="bottom-nav-item ${isProfiel ? 'active' : ''}">
                <span class="nav-icon">👤</span>
                <span class="nav-label">Profiel</span>
            </a>
        `;
        document.body.appendChild(bottomNav);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.initMobileNavigation === "function") {
        window.initMobileNavigation();
    }
    if (typeof window.pasMenuZichtbaarheidToe === "function") {
        window.pasMenuZichtbaarheidToe();
    }

    const vereistDomein = (window.AUTH_CONFIG && window.AUTH_CONFIG.allowedDomain) ? window.AUTH_CONFIG.allowedDomain.toLowerCase() : "@wonderwijs.nl";
    const huidigeEmail = localStorage.getItem('ww_huidige_email');
    const isAuthenticated = huidigeEmail && huidigeEmail.toLowerCase().endsWith(vereistDomein);

    const mainApp = document.querySelector('.dashboard-container') || document.getElementById('mainApp');
    if (mainApp) {
        if (isAuthenticated) {
            mainApp.style.opacity = '1';
            mainApp.style.visibility = 'visible';
            mainApp.style.removeProperty('display');
        } else {
            mainApp.style.setProperty('display', 'none', 'important');
        }
    }

    const currentPage = window.location.pathname.split("/").pop();
    document.querySelectorAll('.menu-item').forEach(item => {
        if(!item.classList.contains('logout')) {
            item.classList.remove('active'); 
            const itemPage = item.getAttribute('href');
            // Zorg dat '/' ook matcht als er geen bestandsnaam in de URL staat
            if (itemPage === currentPage || (currentPage === '' && itemPage === '/')) {
                item.classList.add('active'); 
            }
        }
    });
    
    if(typeof toonWillekeurigeTip === "function") toonWillekeurigeTip();
    if(typeof window.updateAftelkalender === "function") window.updateAftelkalender();

    // Specifieke check voor profiel pagina
    if(window.location.pathname.includes('/profiel') || document.getElementById('profielStandaardSchool')) {
        if(typeof window.laadProfielPagina === "function") window.laadProfielPagina();
    }

    // Logo linksboven universeel klikbaar maken naar dashboard op alle pagina's
    document.querySelectorAll('.logo, .logo-img').forEach(el => {
        el.style.cursor = 'pointer';
        el.title = 'Terug naar Dashboard';
        el.onclick = (e) => {
            e.stopPropagation();
            window.location.href = '/';
        };
    });

    if(typeof window.updateAdminButtonVisibility === "function") window.updateAdminButtonVisibility();
    if(typeof window.updateSidebarUserProfile === "function") window.updateSidebarUserProfile();
    if(typeof checkLeerkrachtLogin === "function") checkLeerkrachtLogin(); 
    if(typeof renderBeheerdersTabellen === "function") renderBeheerdersTabellen();
});

// ==========================================
// 5. RENDERING & LOGICA
// ==========================================
window.renderMijnReserveringen = function() {
    const teacherList = document.getElementById('teacherReservationsList');
    const ingelogdeEmail = localStorage.getItem('ww_huidige_email');
    const mijnReserveringen = (reserveringen && ingelogdeEmail) ? reserveringen.filter(r => r.aanvragerEmail === ingelogdeEmail) : [];

    // Dynamische teller updates voor bento KPI kaarten
    const statCountEl = document.getElementById('statReserveringenCount');
    if (statCountEl) {
        statCountEl.innerText = mijnReserveringen.length || 0;
    }
    const statKistenEl = document.getElementById('statLeskistenCount');
    if (statKistenEl && typeof leskisten !== 'undefined') {
        statKistenEl.innerText = leskisten.length || 34;
    }

    if (!teacherList) return;

    if (mijnReserveringen.length === 0) {
        teacherList.innerHTML = `
        <div style="padding: 28px 20px; text-align: center; background: rgba(248, 250, 252, 0.7); border-radius: var(--radius-md); border: 1.5px dashed rgba(203, 213, 225, 0.8);">
            <div style="font-size: 28px; margin-bottom: 8px;">📦</div>
            <p style="color: var(--slate-600); font-size: 14px; font-weight: 600; margin: 0 0 6px 0;">Geen actieve reserveringen</p>
            <p style="color: var(--slate-400); font-size: 12.5px; margin: 0 0 16px 0;">Kies een leskist of digitaal leermiddel voor jouw klas.</p>
            <a href="/reserveren" class="pill-btn pill-btn-primary" style="display: inline-flex; font-size: 12.5px; padding: 8px 18px;">
                <span>Bekijk leskisten & reserveer</span>
                <span class="pill-arrow">→</span>
            </a>
        </div>`;
    } else {
        teacherList.innerHTML = mijnReserveringen.map(r => {
            const periode = window.vindPeriode(r);
            const isGeaccepteerd = r.status === "Geaccepteerd";
            const isAfgewezen = r.status === "Afgewezen";
            let statusColor = isGeaccepteerd ? "#6fa62c" : (isAfgewezen ? "#ef4444" : "#d97706");
            let statusBg = isGeaccepteerd ? "rgba(140, 198, 63, 0.14)" : (isAfgewezen ? "rgba(239, 68, 68, 0.12)" : "rgba(245, 158, 11, 0.14)");
            let statusBorder = isGeaccepteerd ? "rgba(140, 198, 63, 0.3)" : (isAfgewezen ? "rgba(239, 68, 68, 0.3)" : "rgba(245, 158, 11, 0.3)");
            let statusIcon = isGeaccepteerd ? "✓" : (isAfgewezen ? "✕" : "⏳");
            return `
            <div class="task-item" style="border-left: 4px solid ${statusColor};">
                <div class="task-info">
                    <strong>${escapeHtml(r.kist)}</strong>
                    <span>Periode: ${escapeHtml(periode ? periode.naam : 'Lopend schooljaar')} • Wonderwijs</span>
                    ${(r.opmerking || r.toelichting) ? `<span style="font-size: 11.5px; color: #92400e; background: #fef3c7; border: 1px solid #fde68a; padding: 2px 7px; border-radius: 6px; display: inline-block; margin-top: 4px;">💬 <em>"${escapeHtml(r.opmerking || r.toelichting)}"</em></span>` : ''}
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="background: ${statusBg}; color: ${statusColor}; border: 1px solid ${statusBorder}; font-size: 11.5px; padding: 4px 10px; border-radius: var(--radius-full); font-weight: 700; display: inline-flex; align-items: center; gap: 5px;">
                        <span>${statusIcon}</span>
                        <span>${r.status}</span>
                    </span>
                </div>
            </div>`;
        }).join('');
    }
};

window.renderReserveringsGrid = function() {
    const container = document.getElementById('leskistenContainer');
    if(!container) return;
    
    let gefilterd = leskisten.filter(k => {
        let matchFilter = true;
        if(actieveDocentFilter === 'Favorieten') matchFilter = mijnFavorieten.includes(k.id);
        else if(actieveDocentFilter !== 'Alle') matchFilter = k.doelgroep && k.doelgroep.includes(actieveDocentFilter);
        
        let matchZoek = actieveDocentZoekterm === '' || (k.naam && k.naam.toLowerCase().includes(actieveDocentZoekterm)) || (k.tag && k.tag.toLowerCase().includes(actieveDocentZoekterm));
        return matchFilter && matchZoek;
    });

    if(gefilterd.length === 0) {
        container.innerHTML = "<p style='color:#64748b; width: 100%; grid-column: 1 / -1; padding: 20px 0;'>Er staan nog geen materialen in de database.</p>";
        container.style.display = "block";
        return;
    }

    // Automatisch op alfabetische volgorde (A t/m Z)
    gefilterd.sort((a, b) => (a.naam || '').localeCompare((b.naam || ''), 'nl', { sensitivity: 'base', numeric: true }));

    container.style.display = "grid";
    container.style.gridTemplateColumns = "repeat(auto-fill, minmax(260px, 1fr))";
    container.style.gap = "20px";
    
    container.innerHTML = gefilterd.map(kist => {
        let isKapot = kist.beschikbaar === false;
        let isFav = mijnFavorieten.includes(kist.id);
        
        // Controleer beschikbaarheid over de officiële periodes uit het beheerderssysteem
        const checkPeriodes = (typeof periodes !== 'undefined' && Array.isArray(periodes) && periodes.length > 0) 
            ? periodes 
            : defaultWonderwijsPeriodes;
        const bezettePeriodesCount = checkPeriodes.filter(p => typeof window.isKistGereserveerdInPeriode === 'function' && window.isKistGereserveerdInPeriode(kist.naam, p.id, kist.id)).length;
        const isVolledigBezet = checkPeriodes.length > 0 && bezettePeriodesCount === checkPeriodes.length;
        const vrijePeriodesCount = Math.max(0, checkPeriodes.length - bezettePeriodesCount);

        let statusBadgeHtml = '';
        if (isKapot) {
            statusBadgeHtml = `<div style="margin-bottom: 8px; display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 700; color: #dc2626; background: #fef2f2; border: 1px solid #fecaca; padding: 3px 9px; border-radius: 20px; width: fit-content;">⚠️ In reparatie</div>`;
        } else if (isVolledigBezet) {
            statusBadgeHtml = `<div style="margin-bottom: 8px; display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 700; color: #b91c1c; background: #fef2f2; border: 1px solid #fecaca; padding: 3px 9px; border-radius: 20px; width: fit-content;">🔒 Alle periodes volgeboekt</div>`;
        } else if (bezettePeriodesCount > 0) {
            statusBadgeHtml = `<div style="margin-bottom: 8px; display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 600; color: #475569; background: #f8fafc; border: 1px solid #cbd5e1; padding: 3px 9px; border-radius: 20px; width: fit-content;">📅 ${vrijePeriodesCount} van ${checkPeriodes.length} periodes vrij</div>`;
        } else {
            statusBadgeHtml = `<div style="margin-bottom: 8px; display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 700; color: #15803d; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 3px 9px; border-radius: 20px; width: fit-content;">✅ Beschikbaar</div>`;
        }

        let hartjeHtml = `<div onclick="window.toggleFavoriet(${kist.id}, event)" style="position: absolute; top: 10px; right: 10px; background: rgba(255,255,255,0.9); border-radius: 50%; width: 35px; height: 35px; display: flex; align-items: center; justify-content: center; font-size: 18px; cursor: pointer; box-shadow: 0 2px 4px rgba(0,0,0,0.1); z-index: 10;">${isFav ? '❤️' : '🤍'}</div>`;
        let actieHtml = isKapot 
            ? `<div style="color: #E74C3C; font-weight: bold; font-size: 13px; margin-top: auto; padding-top: 15px;">⚠️ Tijdelijk in reparatie</div>` 
            : isVolledigBezet
                ? `<button class="btn-submit" style="margin-top: auto; background: #64748b; color: white; border: none; padding: 10px; border-radius: 6px; cursor: pointer; font-weight: bold; width: 100%;">Bekijk details (Volgeboekt)</button>`
                : `<button class="btn-submit" style="margin-top: auto; background: #3e2723; color: white; border: none; padding: 10px; border-radius: 6px; cursor: pointer; font-weight: bold; width: 100%;">Informatie &amp; Reserveren</button>`;
        let clickEvent = isKapot ? `` : `onclick="window.openLeskistInfo(${kist.id})"`;
        let styling = isKapot ? `opacity: 0.6; cursor: not-allowed;` : `cursor: pointer;`;
        let imgSource = kist.afbeelding && kist.afbeelding.startsWith('data:image') ? kist.afbeelding : (kist.afbeelding || defaultImg);
        
        let pdfBadgeHtml = '';
        if (kist.pdfs && Array.isArray(kist.pdfs) && kist.pdfs.length > 0) {
            const aantal = kist.pdfs.length;
            const label = aantal === 1 ? '1 leskaart / bijlage' : `${aantal} leskaarten / bijlagen`;
            pdfBadgeHtml = `
                <div style="margin-bottom: 12px; display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 700; color: #15803d; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 10px; border-radius: 20px; width: fit-content;">
                    <span>📄</span> ${label}
                </div>
            `;
        }

        return `
        <div class="leskist-card" ${clickEvent} style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05); display: flex; flex-direction: column; position: relative; -webkit-backface-visibility: hidden; backface-visibility: hidden; transform: translateZ(0); ${styling}">
            ${hartjeHtml}
            <div style="height: 160px; overflow: hidden; flex-shrink: 0;">
                <img src="${imgSource}" alt="${kist.naam}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div style="padding: 20px; display: flex; flex-direction: column; flex-grow: 1;">
                <h3 style="margin-top: 0; font-size: 18px; color: #1e293b; margin-bottom: 5px;">${kist.naam}</h3>
                <p style="font-size: 13px; color: #64748b; margin-bottom: 8px;">${kist.tag}</p>
                ${statusBadgeHtml}
                ${pdfBadgeHtml}
                ${actieHtml}
            </div>
        </div>`;
    }).join('');
    if (typeof window.checkUrlReservationParam === "function" && !window._hasCheckedUrlParam) {
        window.checkUrlReservationParam();
    }
};

window.filterLesideeen = function(cat) {
    actieveLesideeFilter = cat;
    window.renderLesideeenGrid();
};

window.zoekLesideeen = function(val) {
    actieveLesideeZoekterm = (val || '').toLowerCase().trim();
    window.renderLesideeenGrid();
};

window.openLesModal = function(id) {
    const idee = lesideeen.find(i => i.id == id);
    if (!idee) return;

    // 1. Zoek de echte kist via vindKistVoorIdee (NOOIT blind terugvallen op leskisten[0]!)
    const kist = window.vindKistVoorIdee(idee);
    const kistNaam = kist ? kist.naam : (idee.kistNaam || window.detecteerKistNaam(idee.titel, idee.beschrijving));
    const kistIdParam = (kist && kist.id) ? (kist.id || encodeURIComponent(kist.naam)) : encodeURIComponent(kistNaam);
    const reserveerUrl = `/reserveren?kist=${encodeURIComponent(kistIdParam)}`;

    const titleEl = document.getElementById('lesModalTitle');
    if (titleEl) titleEl.innerText = idee.titel;

    const bodyEl = document.getElementById('lesModalBody');
    if (!bodyEl) return;

    // 2. Haal lesbrief op of vul aan met authentiek template voor deze specifieke kist
    const template = window.getTemplateLesbriefVoorKist(kistNaam, idee);
    let lb = idee.lesbrief || {};
    
    // Voorkom '3d pennen' verontreiniging op niet-3d lessen
    if (!lb.kistMateriaal || (lb.kistMateriaal.toLowerCase().includes('3d pen') && !kistNaam.toLowerCase().includes('3d pen'))) {
        lb = { ...template, ...lb, kistMateriaal: template.kistMateriaal, klasMateriaal: template.klasMateriaal || lb.klasMateriaal };
    }

    const doelgroep = idee.doelgroep || idee.bouw || 'Alle groepen';
    const moeilijkheid = idee.moeilijkheid || (doelgroep.includes('1-2') ? 'Beginner ⭐' : (doelgroep.includes('7-8') ? 'Uitdagend ⭐⭐⭐' : 'Gemiddeld ⭐⭐'));
    const tijdOpbouw = lb.tijdsopbouw || template.tijdsopbouw || {};
    const dg = lb.dgDoelen || template.dgDoelen || {};
    const bestanden = idee.bestanden || [];

    let filesHtml = '';
    if (bestanden && bestanden.length > 0) {
        filesHtml = `
        <div class="les-downloads-box">
            <div style="display: flex; align-items: center; justify-content: space-between;">
                <strong style="color: var(--slate-900); font-size: 14px; display: flex; align-items: center; gap: 7px;">
                    <span>📎</span> <span>Lesbijlagen & Werkbladen (${bestanden.length})</span>
                </strong>
                <span style="font-size: 11px; color: var(--slate-500);">Direct te downloaden voor in de klas</span>
            </div>
            <div class="downloads-grid">
                ${bestanden.map((f) => {
                    const icon = (f.naam && f.naam.toLowerCase().endsWith('.pdf')) ? '📄' : ((f.naam && f.naam.toLowerCase().match(/\.(doc|docx)$/)) ? '📝' : ((f.naam && f.naam.toLowerCase().match(/\.(ppt|pptx)$/)) ? '📊' : '📁'));
                    return `
                    <div class="download-file-card">
                        <div class="download-file-info">
                            <span class="download-file-icon">${icon}</span>
                            <div style="overflow: hidden;">
                                <div class="download-file-name" title="${f.naam}">${f.naam}</div>
                                <div class="download-file-size">${f.grootte || 'Bijlage'}</div>
                            </div>
                        </div>
                        <a href="${f.data}" download="${f.naam}" target="_blank" class="btn-download-action">
                            <span>📥 Download</span>
                        </a>
                    </div>`;
                }).join('')}
            </div>
        </div>`;
    } else {
        filesHtml = `
        <div style="background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: var(--radius-md); padding: 12px 16px; margin-top: 15px; display: flex; align-items: center; justify-content: space-between;">
            <span style="font-size: 13px; color: var(--slate-500); display: flex; align-items: center; gap: 6px;">
                <span>📎</span> <span>Nog geen bestanden of werkbladen geüpload voor deze les.</span>
            </span>
            <span style="font-size: 11.5px; color: var(--slate-400);">Kan worden toegevoegd in het beheer</span>
        </div>`;
    }

    const dgKerndoelen = (dg.kerndoelenWonderwijs && Array.isArray(dg.kerndoelenWonderwijs) && dg.kerndoelenWonderwijs.length > 0)
        ? dg.kerndoelenWonderwijs
        : (template.dgDoelen && template.dgDoelen.kerndoelenWonderwijs ? template.dgDoelen.kerndoelenWonderwijs : []);

    bodyEl.innerHTML = `
        <!-- Meta badges rij -->
        <div class="les-meta-badges" style="margin-bottom: 18px;">
            <span class="les-meta-badge primary">🎯 Bouw: ${doelgroep}</span>
            <span class="les-meta-badge accent">⚡ Niveau: ${moeilijkheid}</span>
            <span class="les-meta-badge">⏱️ Duur: ${lb.tijd || template.tijd || '60 min'}</span>
            <span class="les-meta-badge">👥 ${lb.organisatie || template.organisatie || 'In tweetallen'}</span>
            <span class="les-meta-badge" style="background: #e0e7ff; color: #3730a3;">🏷️ ${idee.categorie || 'Lesidee'}</span>
        </div>

        <!-- Reserveer Kist Callout -->
        <div style="background: linear-gradient(135deg, rgba(140, 198, 63, 0.12), rgba(22, 163, 74, 0.08)); border: 1.5px solid rgba(140, 198, 63, 0.4); border-radius: var(--radius-lg); padding: 14px 18px; margin-bottom: 22px; display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;">
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 26px;">📦</span>
                <div>
                    <strong style="color: #14532d; font-size: 14px; display: block;">Benodigde leskist: ${kistNaam}</strong>
                    <span style="color: #166534; font-size: 12.5px;">Beschikbaar via het Verwonderlab uitleensysteem</span>
                </div>
            </div>
            <a href="${reserveerUrl}" class="btn-direct-reserve" style="width: auto; padding: 9px 20px; font-size: 13px; text-decoration: none;">
                <span>📅 Reserveer deze kist direct</span>
            </a>
        </div>

        <!-- Korte introductie -->
        ${idee.beschrijving ? `
        <div style="margin-bottom: 22px;">
            <h4 style="font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 800; color: var(--slate-400); margin: 0 0 6px 0;">Lesomschrijving & Doel</h4>
            <p style="color: var(--slate-700); font-size: 14px; line-height: 1.65; margin: 0;">${idee.beschrijving}</p>
        </div>` : ''}

        <!-- Doelen Digitale Geletterdheid (Wonderwijs) -->
        <div class="lesbrief-section">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
                <h4 style="font-size: 15px; font-weight: 800; color: var(--slate-900); margin: 0; display: flex; align-items: center; gap: 8px;">
                    <span>🧠</span> <span>Raakvlakken met de Wonderwijs Leerlijn Digitale Geletterdheid</span>
                </h4>
                <span style="font-size: 11px; font-weight: 700; background: rgba(140, 198, 63, 0.18); color: #166534; padding: 4px 10px; border-radius: 9999px;">Wonderwijs Curriculum 2026</span>
            </div>
            <div class="lesbrief-dg-box">
                <div class="dg-domain-badge">
                    <span>${dg.domein || template.dgDoelen.domein || 'Domein 2: Ontwerpen & Maken'}</span>
                </div>
                ${dgKerndoelen && dgKerndoelen.length > 0 ? `
                <div style="margin-top: 12px;">
                    <strong style="color: #0f172a; font-size: 13px; display: block; margin-bottom: 8px;">🎯 Gekoppelde kerndoelen & domeinen uit de leerlijn:</strong>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        ${dgKerndoelen.map(k => `
                            <div class="dg-kerndoel-chip-card">
                                <span style="color: #16a34a; font-size: 15px; font-weight: 900; line-height: 1;">✓</span>
                                <span style="font-size: 13px; color: #1e293b; line-height: 1.5; font-weight: 600;">${k}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>` : ''}
                ${(dg.leerlingDoelen || template.dgDoelen.leerlingDoelen) ? `
                <div style="margin-top: 14px; padding-top: 12px; border-top: 1.5px dashed #cbd5e1;">
                    <strong style="color: #166534; font-size: 13px; display: flex; align-items: center; gap: 6px;">
                        <span>🌱</span> <span>Wat leert de leerling tijdens deze les?</span>
                    </strong>
                    <p style="margin: 6px 0 0 0; color: #334155; font-size: 13px; line-height: 1.6;">${dg.leerlingDoelen || template.dgDoelen.leerlingDoelen}</p>
                </div>` : ''}
            </div>
        </div>

        <!-- Benodigdheden & Praktische Voorbereiding -->
        <div class="lesbrief-section">
            <h4 style="font-size: 15px; font-weight: 800; color: var(--slate-900); margin: 0 0 10px 0;">🧰 Benodigdheden & Voorbereiding</h4>
            <div class="lesbrief-materials-card">
                <div class="material-col">
                    <span class="mat-label">📦 Uit het Verwonderlab (${kistNaam}):</span>
                    <p style="font-weight: 600; color: #1e293b;">${lb.kistMateriaal || template.kistMateriaal || kistNaam}</p>
                </div>
                <div class="material-col">
                    <span class="mat-label">🏫 In het eigen klaslokaal aanwezig:</span>
                    <p>${lb.klasMateriaal || template.klasMateriaal || 'Tablets of laptops, digibord, schrijfspullen'}</p>
                </div>
                <div class="prep-note">
                    <strong>💡 Praktische voorbereiding leerkracht (${tijdOpbouw.voorbereiding || lb.voorbereidingTijd || template.tijdsopbouw.voorbereiding || '10 min'}):</strong>
                    <span>${lb.voorbereiding || template.voorbereiding || 'Zet de materialen klaar en controleer de acculading.'}</span>
                </div>
            </div>
        </div>

        <!-- Lesverloop in fasen -->
        <div class="lesbrief-section">
            <h4 style="font-size: 15px; font-weight: 800; color: var(--slate-900); margin: 0 0 10px 0;">🚀 Volledig Stapsgewijs Lesverloop</h4>
            <div class="lesbrief-step-card step-inleiding">
                <div class="step-header">
                    <span class="step-num">1</span>
                    <strong style="color: #1e3a8a;">Inleiding & Prikkeling (${tijdOpbouw.inleiding || lb.inleidingTijd || template.tijdsopbouw.inleiding || '15 min'})</strong>
                </div>
                <div class="step-content">${lb.inleiding || template.inleiding || 'Introduceer het onderwerp en activeer voorkennis bij de leerlingen.'}</div>
            </div>
            <div class="lesbrief-step-card step-kern">
                <div class="step-header">
                    <span class="step-num">2</span>
                    <strong style="color: #14532d;">Kernactiviteit & Challenge (${tijdOpbouw.kern || lb.kernTijd || template.tijdsopbouw.kern || '30 min'})</strong>
                </div>
                <div class="step-content">${lb.kern || template.kern || 'Leerlingen gaan actief en zelfstandig of in tweetallen aan de slag met de opdracht.'}</div>
            </div>
            <div class="lesbrief-step-card step-afsluiting">
                <div class="step-header">
                    <span class="step-num">3</span>
                    <strong style="color: #78350f;">Demonstratie, Evaluatie & Reflectie (${tijdOpbouw.afsluiting || lb.afsluitingTijd || template.tijdsopbouw.afsluiting || '15 min'})</strong>
                </div>
                <div class="step-content">${lb.afsluiting || template.afsluiting || 'Presenteer resultaten klassikaal en bespreek wat er goed ging en wat beter kon.'}</div>
            </div>
        </div>

        <!-- Differentiatie & Tips -->
        ${(lb.differentiatie || lb.tips || template.differentiatie) ? `
        <div class="lesbrief-section">
            <h4 style="font-size: 15px; font-weight: 800; color: var(--slate-900); margin: 0 0 10px 0;">🌟 Differentiatie & Verdieping</h4>
            <div class="lesbrief-diff-card">
                ${(lb.differentiatie && lb.differentiatie.uitdaging) ? `<div class="diff-star">${lb.differentiatie.uitdaging}</div>` : (template.differentiatie ? `<div class="diff-star">${template.differentiatie.uitdaging}</div>` : '')}
                ${(lb.differentiatie && lb.differentiatie.ondersteuning) ? `<div class="diff-support">${lb.differentiatie.ondersteuning}</div>` : (template.differentiatie ? `<div class="diff-support">${template.differentiatie.ondersteuning}</div>` : '')}
                ${(!lb.differentiatie && lb.tips) ? `<div>💡 ${lb.tips}</div>` : ''}
            </div>
        </div>` : ''}

        <!-- Bestanden & Bijlagen Downloads -->
        <div class="lesbrief-section">
            <h4 style="font-size: 15px; font-weight: 800; color: var(--slate-900); margin: 0 0 4px 0;">📥 Lesmateriaal & Documenten</h4>
            ${filesHtml}
        </div>

        ${idee.link ? `
        <div style="margin-top: 18px;">
            <a href="${idee.link}" target="_blank" style="display: inline-flex; align-items: center; gap: 6px; color: #2563eb; font-weight: 700; text-decoration: none; font-size: 13.5px;">
                <span>🌐 Open externe online handleiding & tools →</span>
            </a>
        </div>` : ''}

        <!-- Footer CTA -->
        <div style="margin-top: 25px; padding-top: 20px; border-top: 1px solid var(--slate-200); display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
            <button type="button" onclick="window.sluitAlleModals()" style="background: #f1f5f9; color: #475569; border: 1px solid #cbd5e1; padding: 10px 20px; border-radius: var(--radius-md); font-weight: 700; cursor: pointer;">
                Sluiten
            </button>
            <a href="${reserveerUrl}" class="btn-direct-reserve" style="width: auto; padding: 11px 26px; font-size: 14px; text-decoration: none;">
                <span>📅 Reserveer direct '${kistNaam}'</span>
            </a>
        </div>
    `;

    const modal = document.getElementById('lesModal');
    if (modal) modal.style.display = 'flex';
};

window.checkUrlReservationParam = function() {
    if (window._hasCheckedUrlParam) return;
    const params = new URLSearchParams(window.location.search);
    const kistParam = params.get('kist');
    if (!kistParam || !leskisten || leskisten.length === 0) return;
    window._hasCheckedUrlParam = true;

    const term = decodeURIComponent(kistParam).toLowerCase().trim();
    const gevonden = leskisten.find(k => 
        k.id.toString() === term || 
        (k.naam && k.naam.toLowerCase().includes(term)) ||
        (k.naam && term.includes(k.naam.toLowerCase()))
    );

    if (gevonden) {
        setTimeout(() => {
            if (typeof window.openLeskistInfo === 'function') {
                window.openLeskistInfo(gevonden.id);
            }
            const cards = document.querySelectorAll('.leskist-card');
            cards.forEach(card => {
                if (card.innerText.toLowerCase().includes(gevonden.naam.toLowerCase())) {
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    card.style.border = '2px solid #8CC63F';
                    card.style.boxShadow = '0 0 0 4px rgba(140, 198, 63, 0.25), 0 10px 25px rgba(0,0,0,0.1)';
                }
            });
        }, 350);
    }
};

window.renderLesideeenGrid = function() {
    const container = document.getElementById('lesideeenContainer');
    if(!container) return;
    
    container.style.display = 'block';
    if(lesideeen.length === 0) {
        lesideeen = window.verrijkLesideeen([]);
        slaDataOp();
    }

    // Filter balk
    const uniekeCategorieen = ['Alle', ...new Set(lesideeen.map(i => i.categorie || 'Inspiratie'))];
    let filterHtml = `
    <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 25px; align-items: center; justify-content: space-between; background: white; padding: 14px 20px; border-radius: 12px; border: 1px solid #e2e8f0; box-shadow: 0 2px 6px rgba(0,0,0,0.02);">
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">`;
    
    uniekeCategorieen.forEach(cat => {
        const isActive = actieveLesideeFilter === cat;
        const bg = isActive ? '#8CC63F' : '#ffffff';
        const color = isActive ? '#ffffff' : '#475569';
        const border = isActive ? '1px solid #8CC63F' : '1px solid #cbd5e1';
        filterHtml += `<button onclick="window.filterLesideeen('${cat}')" style="background: ${bg}; color: ${color}; border: ${border}; padding: 7px 16px; border-radius: 20px; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s ease; box-shadow: ${isActive ? '0 3px 8px rgba(140, 198, 63, 0.3)' : 'none'};">${cat}</button>`;
    });
    
    filterHtml += `</div>
        <div>
            <input type="text" id="lesideeZoekInput" placeholder="🔍 Zoek op titel, leskist of doelgroep..." value="${actieveLesideeZoekterm}" onkeyup="window.zoekLesideeen(this.value)" style="padding: 8px 16px; border: 1px solid #cbd5e1; border-radius: 20px; outline: none; font-size: 13px; width: 260px; background: #f8fafc;">
        </div>
    </div>`;

    const gefilterdeIdeeen = (actieveLesideeFilter === 'Alle' ? lesideeen : lesideeen.filter(i => i.categorie === actieveLesideeFilter))
        .filter(i => {
            if (!actieveLesideeZoekterm) return true;
            const term = actieveLesideeZoekterm;
            return (i.titel && i.titel.toLowerCase().includes(term)) ||
                   (i.beschrijving && i.beschrijving.toLowerCase().includes(term)) ||
                   (i.kistNaam && i.kistNaam.toLowerCase().includes(term)) ||
                   (i.categorie && i.categorie.toLowerCase().includes(term)) ||
                   (i.bouw && i.bouw.toLowerCase().includes(term));
        });

    let gridHtml = '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 24px; width: 100%;">';
    
    if(gefilterdeIdeeen.length === 0) {
        gridHtml += "<div style='grid-column: 1 / -1; padding: 40px; text-align: center; background: white; border-radius: 12px; color: #64748b; border: 1px solid #e2e8f0;'>Geen lesideeën gevonden voor de huidige selectie.</div>";
    } else {
        gefilterdeIdeeen.forEach(idee => {
            const kistObj = window.vindKistVoorIdee(idee);
            const kistNaam = kistObj.naam || idee.kistNaam || window.detecteerKistNaam(idee.titel, idee.beschrijving);
            const primaireDoel = window.getPrimaireDgDoelVoorIdee(idee);
            const bouwBadge = idee.doelgroep || idee.bouw || "Alle groepen";
            const categorieBadge = idee.categorie || "Inspiratie";
            const moeilijkheid = idee.moeilijkheid || (bouwBadge.includes("1-2") ? "Beginner ⭐" : (bouwBadge.includes("7-8") ? "Uitdagend ⭐⭐⭐" : "Gemiddeld ⭐⭐"));
            
            let diffClass = "gemiddeld";
            if (moeilijkheid.includes("Beginner") || bouwBadge.includes("1-2") || bouwBadge.includes("3-4")) diffClass = "beginner";
            else if (moeilijkheid.includes("Uitdagend") || bouwBadge.includes("7-8")) diffClass = "uitdagend";

            const reserveerUrl = `/reserveren?kist=${encodeURIComponent(kistNaam)}`;
            const detailId = `lesbrief-detail-${idee.id}`;

            gridHtml += `
            <div class="idea-card" id="idea-card-${idee.id}">
                <div class="idea-card-body" style="padding: 24px;">
                    <!-- Badges balk: Categorie, Doelgroep en Moeilijkheidsgraad (Geen afbeelding!) -->
                    <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; align-items: center;">
                        <span class="idea-badge" style="background: rgba(15, 23, 42, 0.05); color: var(--slate-700);">${categorieBadge}</span>
                        <span class="idea-badge bouw">🎯 ${bouwBadge}</span>
                        <span class="idea-badge moeilijkheid ${diffClass}">⚡ ${moeilijkheid}</span>
                    </div>

                    <h3 style="font-size: 18px; font-weight: 800; color: var(--slate-950); margin: 0 0 10px 0; line-height: 1.35;">${idee.titel}</h3>
                    
                    <div class="idea-material-tag" style="margin-bottom: 8px;">
                        <span>📦</span> <span>Leskist: <strong>${kistNaam}</strong></span>
                    </div>

                    <div class="idea-dg-goal-tag" style="margin-bottom: 14px;">
                        <span style="font-size: 14px; line-height: 1;">🎯</span>
                        <span>Doel DG: <strong>${primaireDoel}</strong></span>
                    </div>

                    <p style="color: var(--slate-600); font-size: 13.5px; line-height: 1.6; margin-bottom: 20px; flex-grow: 1;">${idee.beschrijving || ""}</p>

                    <!-- Actieknoppen rij: Pop-up Lesbrief & Direct Reserveren -->
                    <div class="idea-actions-row">
                        <button type="button" onclick="window.openLesModal(${idee.id})" class="btn-open-les">
                            <span>📖 Open les</span>
                        </button>
                        <a href="${reserveerUrl}" class="btn-direct-reserve">
                            <span>📅 Reserveer kist</span>
                        </a>
                    </div>
                </div>
            </div>`;
        });
    }
    gridHtml += '</div>';
    container.innerHTML = filterHtml + gridHtml;
};

window.formatteerAanvraagTijdstip = function(r) {
    if (!r) return '';
    const nlOptsDateTime = { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' };
    const nlOptsDateOnly = { day: 'numeric', month: 'short', year: 'numeric' };

    if (r.aangevraagdOp && typeof r.aangevraagdOp === 'string' && r.aangevraagdOp.includes('T')) {
        const d = new Date(r.aangevraagdOp);
        if (!isNaN(d.getTime())) return d.toLocaleDateString('nl-NL', nlOptsDateTime);
    }
    const numId = Number(r.id);
    if (!isNaN(numId) && numId > 1600000000000 && numId < 2500000000000) {
        const d = new Date(numId);
        if (!isNaN(d.getTime())) return d.toLocaleDateString('nl-NL', nlOptsDateTime);
    }
    if (r.aangevraagdOp) {
        const d = new Date(r.aangevraagdOp);
        if (!isNaN(d.getTime())) return d.toLocaleDateString('nl-NL', nlOptsDateOnly);
        return String(r.aangevraagdOp);
    }
    return '';
};

window.renderBeheerdersTabellen = function() {
    const periodesBody = document.getElementById('adminPeriodsBody');
    if (periodesBody) {
        periodesBody.innerHTML = periodes.map(p => `<tr>
            <td style="padding: 14px 18px;"><strong>${p.naam}</strong></td>
            <td style="padding: 14px 18px; color: #475569;">${window.formatteerDatumNL(p.start)}</td>
            <td style="padding: 14px 18px; color: #475569;">${window.formatteerDatumNL(p.eind)}</td>
            <td style="text-align: right; padding: 14px 18px; white-space: nowrap;">
                <button class="btn-table-edit" onclick="window.openPeriodeModal(${p.id})">✏️ Bewerken</button>
                <button class="btn-table-delete" onclick="window.deletePeriode(${p.id})">🗑️ Verwijderen</button>
            </td>
        </tr>`).join('');
    }

    const scholenBody = document.getElementById('adminScholenBody');
    if (scholenBody) {
        scholenBody.innerHTML = scholen.map(s => `<tr>
            <td style="padding: 14px 18px;"><strong>${s.naam}</strong></td>
            <td style="text-align: right; padding: 14px 18px; white-space: nowrap;">
                <button class="btn-table-edit" onclick="window.openSchoolModal(${s.id})">✏️ Bewerken</button>
                <button class="btn-table-delete" onclick="window.deleteSchool(${s.id})">🗑️ Verwijderen</button>
            </td>
        </tr>`).join('');
    }

    const gebruikersBody = document.getElementById('adminGebruikersBody');
    if (gebruikersBody) {
        if (beheerdersLijst.length === 0) {
            gebruikersBody.innerHTML = `<tr><td colspan="2" style="text-align: center; padding: 25px; color: #64748b;">Nog geen extra beheerders toegevoegd.</td></tr>`;
        } else {
            gebruikersBody.innerHTML = beheerdersLijst.map(b => `<tr>
                <td style="padding: 14px 18px; font-family: monospace; font-size: 13.5px;"><strong>${escapeHtml(b.email)}</strong></td>
                <td style="text-align: right; padding: 14px 18px; white-space: nowrap;">
                    <button class="btn-table-delete" onclick="window.verwijderBeheerder(${Number(b.id)})">🗑️ Rechten Intrekken</button>
                </td>
            </tr>`).join('');
        }
    }

    const reserveringenBody = document.getElementById('adminReservationsBody');
    if (typeof window.renderZwarteLijstTab === 'function') window.renderZwarteLijstTab();
    if (typeof window.renderAdminBeschikbaarheidTab === 'function') window.renderAdminBeschikbaarheidTab();
    if (reserveringenBody) {
        // Vul dropdown filters dynamisch bij indien nog niet gevuld
        const filterPeriodeSelect = document.getElementById('adminFilterPeriode');
        if (filterPeriodeSelect && (filterPeriodeSelect.options.length <= 1 || filterPeriodeSelect.options.length - 1 !== periodes.length) && periodes.length > 0) {
            const huidigeVal = filterPeriodeSelect.value;
            filterPeriodeSelect.innerHTML = '<option value="Alle">Alle Periodes</option>';
            periodes.forEach(p => {
                filterPeriodeSelect.innerHTML += `<option value="${p.id}">${p.naam} (${window.formatteerDatumNL(p.start)} t/m ${window.formatteerDatumNL(p.eind)})</option>`;
            });
            if (huidigeVal) filterPeriodeSelect.value = huidigeVal;
        }

        const filterSchoolSelect = document.getElementById('adminFilterSchool');
        if (filterSchoolSelect && (filterSchoolSelect.options.length <= 1 || filterSchoolSelect.options.length - 1 !== scholen.length) && scholen.length > 0) {
            const huidigeSchoolVal = filterSchoolSelect.value;
            filterSchoolSelect.innerHTML = '<option value="Alle">Alle Locaties / Scholen</option>';
            scholen.forEach(s => {
                filterSchoolSelect.innerHTML += `<option value="${s.naam}">${s.naam}</option>`;
            });
            if (huidigeSchoolVal) filterSchoolSelect.value = huidigeSchoolVal;
        }

        // Lees actieve filters uit
        const gekozenPeriode = filterPeriodeSelect ? filterPeriodeSelect.value : 'Alle';
        const gekozenStatus = document.getElementById('adminFilterStatus') ? document.getElementById('adminFilterStatus').value : 'Alle';
        const gekozenSchool = filterSchoolSelect ? filterSchoolSelect.value : 'Alle';
        const zoekTerm = document.getElementById('adminFilterZoek') ? document.getElementById('adminFilterZoek').value.toLowerCase().trim() : '';

        // Filter de reserveringen
        let gefilterdeReserveringen = reserveringen.filter(r => {
            let matchP = false;
            if (gekozenPeriode === 'Alle') {
                matchP = true;
            } else {
                const pObj = window.vindPeriode(r);
                matchP = (r.periodeId == gekozenPeriode || 
                          String(r.periodeId) === String(gekozenPeriode) || 
                          (pObj && (pObj.id == gekozenPeriode || String(pObj.id) === String(gekozenPeriode))) ||
                          (pObj && pObj.naam && (pObj.naam === gekozenPeriode || pObj.naam.includes('Periode ' + gekozenPeriode))));
            }
            let matchStatus = true;
            if (gekozenStatus === 'Niet ingeleverd') {
                matchStatus = (r.status === 'Geaccepteerd' && !r.ingeleverd && !r.nietOpgehaald);
            } else if (gekozenStatus !== 'Alle') {
                matchStatus = (r.status === gekozenStatus);
            }
            let matchSchool = (gekozenSchool === 'Alle' || (r.school && r.school === gekozenSchool));
            let matchZoek = true;
            if (zoekTerm) {
                const kistNaam = (r.kist || '').toLowerCase();
                const docentNaam = (r.leerkracht || '').toLowerCase();
                const docentMail = (r.aanvragerEmail || '').toLowerCase();
                const schoolNaam = (r.school || '').toLowerCase();
                const opmTekst = (r.opmerking || r.toelichting || '').toLowerCase();
                matchZoek = kistNaam.includes(zoekTerm) || docentNaam.includes(zoekTerm) || docentMail.includes(zoekTerm) || schoolNaam.includes(zoekTerm) || opmTekst.includes(zoekTerm);
            }
            return matchP && matchStatus && matchSchool && matchZoek;
        });

        // Sorteer altijd synchroon volgens de periodes uit het beheerderssysteem (Periode 1 t/m 8)
        gefilterdeReserveringen.sort((a, b) => {
            const pA = window.vindPeriode(a);
            const pB = window.vindPeriode(b);
            const idA = parseInt(pA ? pA.id : a.periodeId) || 999;
            const idB = parseInt(pB ? pB.id : b.periodeId) || 999;
            if (idA !== idB) return idA - idB;
            return (a.kist || '').localeCompare(b.kist || '', 'nl');
        });

        // Werk aantal tekst bij
        const aantalTekst = document.getElementById('reserveringenAantalTekst');
        if (aantalTekst) {
            aantalTekst.innerText = `Toont ${gefilterdeReserveringen.length} van de ${reserveringen.length} reservering(en)`;
        }

        // Bewaar voor PDF export
        window._laatstGefilterdeReserveringen = gefilterdeReserveringen;

        if (gefilterdeReserveringen.length === 0) {
            reserveringenBody.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 30px; color: #888;">Geen reserveringen gevonden die voldoen aan de filters.</td></tr>`;
        } else {
            reserveringenBody.innerHTML = gefilterdeReserveringen.map(r => {
                const periode = window.vindPeriode(r);
                const periodeNaam = (periode && periode.naam) ? periode.naam : (r.periode || r.periodeNaam || `Periode ${r.periodeId || ''} schooljaar 2026/2027`);
                const periodeDatumSub = (periode && periode.start && periode.eind)
                    ? `<div style="font-size: 11.5px; color: #475569; margin-top: 4px; font-weight: 600; white-space: nowrap; display: flex; align-items: center; gap: 4px;"><span>🗓️</span> <span>${window.formatteerDatumNL(periode.start)} t/m ${window.formatteerDatumNL(periode.eind)}</span></div>`
                    : '';
                let statusHTML = '';
                
                if (r.status === "In afwachting") {
                    statusHTML = `<div class="status-actions" style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                        <button class="btn-table-accept" onclick="window.beoordeelReservering(${r.id}, 'Geaccepteerd')">✔ Accepteren</button>
                        <button class="btn-table-reject" onclick="window.beoordeelReservering(${r.id}, 'Afgewezen')">✖ Afwijzen</button>
                    </div>`;
                } else {
                    let statusColor = r.status === "Geaccepteerd" ? "#8CC63F" : (r.status === "Afgewezen" ? "#ef4444" : "#f59e0b");
                    statusHTML = `<span style="background: ${statusColor}; color: white; padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: bold;">${r.status}</span>`;
                    
                    if (r.status === "Geaccepteerd") {
                        let feedbackBtnHTML = '';
                        if (r.feedbackVerstuurd) {
                            feedbackBtnHTML = `<button type="button" class="btn-feedback-action sent" onclick="window.stuurFeedbackFormulier(${r.id})" title="Formulier reeds verstuurd op ${r.feedbackVerstuurdOp || 'onlangs'}. Klik om opnieuw te mailen via Outlook."><span>✅</span> Feedbackformulier verstuurd</button>`;
                        } else {
                            feedbackBtnHTML = `<button type="button" class="btn-feedback-action" onclick="window.stuurFeedbackFormulier(${r.id})" title="Stuur feedbackformulier direct via Outlook naar ${r.aanvragerEmail || 'de leerkracht'}"><span>✉️</span> Stuur feedbackformulier</button>`;
                        }

                        const heeftFeedback = Boolean(r.feedbackOntvangen) || (Array.isArray(feedbackLijst) && feedbackLijst.some(f => f && String(f.resId) === String(r.id)));
                        if (heeftFeedback) {
                            feedbackBtnHTML += `<button type="button" class="btn-view-feedback" onclick="window.bekijkIngevuldeFeedback(${r.id})" title="Bekijk de ingevulde evaluatie en foto's">⭐ Bekijk feedback</button>`;
                        }

                        statusHTML += `
                        <div class="res-logboek-box" style="margin-top: 12px; background: #f8fafc; padding: 12px; border-radius: 10px; border: 1px solid #e2e8f0;">
                            <div style="font-size: 12px; font-weight: 700; color: #334155; margin-bottom: 8px;">📋 Logboek / Status Kist</div>
                            <div class="res-checklist-pills" style="display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 10px; align-items: center;">
                                <label style="font-size: 12px; cursor: pointer; display: flex; align-items: center; gap: 5px; background: ${r.klaar ? '#8CC63F' : '#fff'}; color: ${r.klaar ? '#fff' : '#333'}; padding: 4px 9px; border: 1px solid #cbd5e1; border-radius: 20px;"><input type="checkbox" style="display: none;" onchange="window.updateChecklist(${r.id}, 'klaar', this.checked)" ${r.klaar ? 'checked' : ''}>📦 Klaarzetten</label>
                                <label style="font-size: 12px; cursor: pointer; display: flex; align-items: center; gap: 5px; background: ${r.opgehaald ? '#8CC63F' : '#fff'}; color: ${r.opgehaald ? '#fff' : '#333'}; padding: 4px 9px; border: 1px solid #cbd5e1; border-radius: 20px;"><input type="checkbox" style="display: none;" onchange="window.updateChecklist(${r.id}, 'opgehaald', this.checked)" ${r.opgehaald ? 'checked' : ''}>🤝 Opgehaald</label>
                                <label style="font-size: 12px; cursor: pointer; display: flex; align-items: center; gap: 5px; background: ${r.nietOpgehaald ? '#1e293b' : '#fff'}; color: ${r.nietOpgehaald ? '#fff' : '#333'}; padding: 4px 9px; border: 1px solid ${r.nietOpgehaald ? '#0f172a' : '#cbd5e1'}; border-radius: 20px;"><input type="checkbox" style="display: none;" onchange="window.updateChecklist(${r.id}, 'nietOpgehaald', this.checked)" ${r.nietOpgehaald ? 'checked' : ''}>🚫 Niet opgehaald</label>
                                <label style="font-size: 12px; cursor: pointer; display: flex; align-items: center; gap: 5px; background: ${r.ingeleverd ? '#8CC63F' : '#fff'}; color: ${r.ingeleverd ? '#fff' : '#333'}; padding: 4px 9px; border: 1px solid #cbd5e1; border-radius: 20px;"><input type="checkbox" style="display: none;" onchange="window.updateChecklist(${r.id}, 'ingeleverd', this.checked)" ${r.ingeleverd ? 'checked' : ''}>🔙 Ingeleverd</label>
                                <label style="font-size: 12px; cursor: pointer; display: flex; align-items: center; gap: 5px; background: ${r.compleet ? '#8CC63F' : '#fff'}; color: ${r.compleet ? '#fff' : '#333'}; padding: 4px 9px; border: 1px solid #cbd5e1; border-radius: 20px;"><input type="checkbox" style="display: none;" onchange="window.updateChecklist(${r.id}, 'compleet', this.checked)" ${r.compleet ? 'checked' : ''}>✅ Compleet</label>
                                <label style="font-size: 12px; cursor: pointer; display: flex; align-items: center; gap: 5px; background: ${r.schade ? '#ef4444' : '#fff'}; color: ${r.schade ? '#fff' : '#333'}; padding: 4px 9px; border: 1px solid #cbd5e1; border-radius: 20px;"><input type="checkbox" style="display: none;" onchange="window.updateChecklist(${r.id}, 'schade', this.checked)" ${r.schade ? 'checked' : ''}>⚠️ Schade</label>
                                ${feedbackBtnHTML}
                            </div>
                            <input type="text" placeholder="✏️ Ruimte voor toelichting..." value="${r.toelichting || ''}" onchange="window.updateChecklist(${r.id}, 'toelichting', this.value)" style="width: 100%; box-sizing: border-box; padding: 8px 10px; font-size: 12px; border: 1px solid #cbd5e1; border-radius: 8px; background: #ffffff;">
                        </div>`;
                    }
                }
                
                let actieMenuHTML = `
                    <div style="display: inline-flex; align-items: center; justify-content: center; gap: 6px;">
                        <button type="button" class="btn-table-print-icon" title="Printkaartje maken voor deze reservering" onclick="window.printReserveringsKaartjes(${r.id}, event)" style="background: #f0fdf4; border: 1.5px solid #bbf7d0; border-radius: 8px; padding: 6px 10px; cursor: pointer; font-size: 14px; transition: all 0.2s ease;">🏷️</button>
                        <button type="button" class="btn-table-edit-icon" title="Reservering bewerken" onclick="window.openBewerkReserveringModal(${r.id}, event)" style="background: #f1f5f9; border: 1.5px solid #cbd5e1; border-radius: 8px; padding: 6px 10px; cursor: pointer; font-size: 14px; transition: all 0.2s ease;">✏️</button>
                        <button type="button" class="btn-table-delete-icon" title="Reservering definitief verwijderen" onclick="window.actieReserveringVerwijderen(${r.id}, event)" style="background: #fee2e2; border: 1.5px solid #fecaca; border-radius: 8px; padding: 6px 10px; cursor: pointer; font-size: 14px; transition: all 0.2s ease;">🗑️</button>
                    </div>
                `;
                
                const docentNaam = escapeHtml(r.leerkracht || "Onbekende leerkracht");
                const docentEmail = r.aanvragerEmail 
                    ? `<div style="font-size: 12px; color: #64748b; margin-top: 3px;"><a href="mailto:${escapeHtml(r.aanvragerEmail)}" style="color: #64748b; text-decoration: none; display: inline-flex; align-items: center; gap: 4px; word-break: break-all;">✉️ ${escapeHtml(r.aanvragerEmail)}</a></div>` 
                    : `<div style="font-size: 11px; color: #94a3b8; margin-top: 3px;">(Geen e-mailadres)</div>`;
                const schoolBadge = r.school 
                    ? `<div style="font-size: 12px; color: #334155; margin-top: 4px; font-weight: 600;">🏫 ${escapeHtml(r.school)}</div>` 
                    : '';
                const aanvraagTijd = window.formatteerAanvraagTijdstip(r);
                const aanvraagBadge = aanvraagTijd
                    ? `<div style="margin-top: 5px;"><span style="font-size: 11px; color: #64748b; background: #f8fafc; border: 1px solid #e2e8f0; padding: 2px 7px; border-radius: 6px; display: inline-flex; align-items: center; gap: 4px;" title="Datum en tijd waarop de reservering is aangemaakt">🕒 Gereserveerd op: <strong style="color:#475569;">${escapeHtml(aanvraagTijd)}</strong></span></div>`
                    : '';
                const opmerkingTekst = (r.opmerking || r.toelichting || '').trim();
                const opmerkingBadge = (opmerkingTekst && opmerkingTekst !== '-')
                    ? `<div style="margin-top: 6px; background: #fffbeb; border: 1.5px solid #fcd34d; border-radius: 8px; padding: 6px 10px; font-size: 12px; color: #78350f; line-height: 1.4; max-width: 320px; word-break: break-word;">
                        <span style="font-weight: 700; display: inline-flex; align-items: center; gap: 4px; color: #92400e;">💬 Opmerking leerkracht:</span>
                        <div style="margin-top: 2px; color: #451a03; font-style: italic;">"${escapeHtml(opmerkingTekst)}"</div>
                    </div>` 
                    : '';
                
                let leerkrachtWeergave = `
                    <div>
                        <strong style="color: #0f172a; font-size: 14px;">${docentNaam}</strong>
                        ${docentEmail}
                        ${schoolBadge}
                        ${aanvraagBadge}
                        ${opmerkingBadge}
                    </div>
                `;
                
                return `
                <tr class="res-row-card" style="border-bottom: 1px solid #eee;">
                    <td class="res-col-kist" style="vertical-align: top; padding: 14px 16px;">
                        <span class="mobile-col-label">Leskist</span>
                        <strong style="font-size: 14px; color: #0f172a;">${r.kist}</strong>
                    </td>
                    <td class="res-col-leerkracht" style="vertical-align: top; padding: 14px 16px;">
                        <span class="mobile-col-label">Leerkracht &amp; Locatie</span>
                        ${leerkrachtWeergave}
                    </td>
                    <td class="res-col-periode" style="vertical-align: top; padding: 14px 16px; min-width: 190px;">
                        <span class="mobile-col-label">Uitleenperiode</span>
                        <div style="font-size: 13px; color: #0f172a; font-weight: 700; white-space: nowrap; display: inline-flex; align-items: center; gap: 6px; background: #f8fafc; border: 1.5px solid #cbd5e1; padding: 4px 10px; border-radius: 8px;">
                            <span>📅</span> <span>${periodeNaam}</span>
                        </div>
                        ${periodeDatumSub}
                    </td>
                    <td class="res-col-status" style="vertical-align: top; padding: 14px 16px;">
                        <span class="mobile-col-label">Status &amp; Logboek</span>
                        ${statusHTML}
                    </td>
                    <td class="res-col-actie" style="vertical-align: top; padding: 14px 16px; text-align: center;">
                        <span class="mobile-col-label">Beheer</span>
                        ${actieMenuHTML}
                    </td>
                </tr>`;
            }).join('');
        }
    }

    const leskistenBody = document.getElementById('adminLeskistenBody');
    if (leskistenBody) {
        const gesorteerdeKisten = [...leskisten].sort((a, b) => (a.naam || '').localeCompare((b.naam || ''), 'nl', { sensitivity: 'base', numeric: true }));
        leskistenBody.innerHTML = gesorteerdeKisten.map(kist => {
            let statusBadge = kist.beschikbaar === false 
                ? `<span style="background: rgba(239, 68, 68, 0.1); color: #dc2626; border: 1px solid rgba(239,68,68,0.25); padding: 3px 10px; border-radius: 9999px; font-size: 11px; font-weight: 700;">In reparatie</span>` 
                : `<span style="background: rgba(140, 198, 63, 0.12); color: var(--ww-green-dark); border: 1px solid rgba(140, 198, 63, 0.3); padding: 3px 10px; border-radius: 9999px; font-size: 11px; font-weight: 700;">Actief</span>`;
            let imgSource = kist.afbeelding && kist.afbeelding.startsWith('data:image') ? kist.afbeelding : (kist.afbeelding || defaultImg);
            let pdfAdminBadge = (kist.pdfs && Array.isArray(kist.pdfs) && kist.pdfs.length > 0) 
                ? `<div style="margin-top: 4px;"><span style="display:inline-flex; align-items:center; gap:4px; font-size:11px; color:#15803d; font-weight:700; background:#f0fdf4; border:1px solid #bbf7d0; padding:2px 7px; border-radius:6px;">📄 ${kist.pdfs.length} ${kist.pdfs.length === 1 ? 'bijlage' : 'bijlagen'}</span></div>` 
                : '';
            return `<tr>
                <td style="padding: 12px 18px;"><img src="${imgSource}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 10px; box-shadow: 0 2px 6px rgba(0,0,0,0.06);"></td>
                <td style="padding: 12px 18px;"><strong>${kist.naam}</strong><br><span style="font-size:12px; color:#64748b;">${kist.tag || ''}</span>${pdfAdminBadge}</td>
                <td style="padding: 12px 18px;">${kist.doelgroep || 'Alle groepen'}<br><div style="margin-top: 4px;">${statusBadge}</div></td>
                <td style="text-align: right; padding: 12px 18px; white-space: nowrap;">
                    <button class="btn-table-edit" onclick="window.openMateriaalModal(${kist.id})">✏️ Bewerken</button>
                    <button class="btn-table-delete" onclick="window.deleteMateriaal(${kist.id})">🗑️ Verwijderen</button>
                </td>
            </tr>`;
        }).join('');
    }

    const lesideeenBody = document.getElementById('adminLesideeenBody');
    if (lesideeenBody) {
        if (lesideeen.length === 0) {
            lesideeenBody.innerHTML = `<tr><td colspan="3" style="text-align:center; color:#64748b; padding:25px;">Nog geen lesideeën toegevoegd.</td></tr>`;
        } else {
            lesideeenBody.innerHTML = lesideeen.map(idee => {
                const veiligeBeschrijving = idee.beschrijving || "";
                const korteBeschrijving = veiligeBeschrijving.length > 70 ? veiligeBeschrijving.substring(0,70) + '...' : veiligeBeschrijving;
                return `<tr>
                    <td style="padding: 14px 18px;"><strong>${idee.titel}</strong><br><span style="font-size:12px; color:#64748b;">${idee.categorie || ''}</span></td>
                    <td style="padding: 14px 18px; color: #475569;">${korteBeschrijving}</td>
                    <td style="text-align: right; padding: 14px 18px; white-space: nowrap;">
                        <button class="btn-table-edit" onclick="window.openLesideeModal(${idee.id})">✏️ Bewerken</button>
                        <button class="btn-table-delete" onclick="window.deleteLesidee(${idee.id})">🗑️ Verwijderen</button>
                    </td>
                </tr>`;
            }).join('');
        }
    }

    const elearningBody = document.getElementById('adminElearningBody');
    if (elearningBody) {
        const schoneCursussen = (elearningCursussen || []).filter(c => c && String(c.id) !== '102' && !(c.titel === "Canva voor onderwijs: Hoe begin je met creëren met Canva?" && (!c.lessen || c.lessen.length === 0)));
        if (schoneCursussen.length === 0) {
            elearningBody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#64748b; padding:25px;">Nog geen e-learning modules toegevoegd. Klik op 'Nieuwe cursus toevoegen' om te beginnen.</td></tr>`;
        } else {
            elearningBody.innerHTML = schoneCursussen.map(cursus => {
                let thumbSrc = cursus.thumbnail && cursus.thumbnail.startsWith('data:image') ? cursus.thumbnail : (cursus.thumbnail || 'Verwonderlab.jpg');
                const isZichtbaar = cursus.zichtbaar !== false;
                return `<tr>
                    <td style="padding: 10px 16px;">
                        <img src="${thumbSrc}" style="width: 55px; height: 38px; object-fit: cover; border-radius: 6px; box-shadow: 0 2px 4px rgba(0,0,0,0.06);">
                    </td>
                    <td style="padding: 10px 16px;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <strong>${escapeHtml(cursus.titel || 'Naamloos')}</strong>
                            ${!isZichtbaar ? `<span class="badge-draft-pill">👁️‍🗨️ Concept (Verborgen)</span>` : ''}
                        </div>
                        ${cursus.auteur ? `<span style="font-size:11.5px; color:#64748b;">${escapeHtml(cursus.auteur)}</span>` : ''}
                    </td>
                    <td style="padding: 10px 16px;">
                        <span style="font-size: 11.5px; background: #f1f5f9; color: #475569; padding: 3px 8px; border-radius: 6px; font-weight: 600;">${escapeHtml(cursus.categorie || 'Algemeen')}</span>
                    </td>
                    <td style="padding: 10px 16px; font-size: 12.5px; color: #334155;">${escapeHtml(cursus.niveau || 'Alle niveaus')}</td>
                    <td style="padding: 10px 16px; font-size: 12.5px; color: #334155;">⏱️ ${escapeHtml(cursus.duur || '-')}</td>
                    <td style="text-align: right; padding: 10px 16px; white-space: nowrap;">
                        <button type="button" class="btn-table-visibility ${isZichtbaar ? 'visible' : 'hidden'}" onclick="window.toggleElearningZichtbaarheid(${cursus.id}, event)" title="${isZichtbaar ? 'Nu zichtbaar voor leerkrachten (klik om te verbergen)' : 'Nu verborgen voor leerkrachten (klik om zichtbaar te maken)'}">
                            ${isZichtbaar ? '👁️ Zichtbaar' : '👁️‍🗨️ Verborgen'}
                        </button>
                        <button class="btn-table-edit" onclick="window.openElearningModal(${cursus.id})">✏️ Bewerken</button>
                        <button class="btn-table-delete" onclick="window.deleteElearning(${cursus.id})">🗑️ Verwijderen</button>
                    </td>
                </tr>`;
            }).join('');
        }
    }
}

window.toggleElearningZichtbaarheid = async function(id, evt) {
    if (evt) evt.stopPropagation();
    const cursus = (elearningCursussen || []).find(c => String(c.id) === String(id));
    if (!cursus) return;

    cursus.zichtbaar = cursus.zichtbaar === false ? true : false;
    cursus.laatsteUpdate = new Date().toISOString();

    slaDataOp();
    if (typeof window.renderBeheerdersTabellen === "function") window.renderBeheerdersTabellen();
    if (typeof window.renderElearningGrid === "function") window.renderElearningGrid();

    if (typeof window.toonToastFeedback === 'function') {
        window.toonToastFeedback(cursus.zichtbaar ? '👁️ Cursus is nu zichtbaar voor leerkrachten!' : '👁️‍🗨️ Cursus is nu verborgen voor leerkrachten (concept)');
    } else {
        alert(cursus.zichtbaar ? '👁️ De cursus is nu zichtbaar voor leerkrachten!' : '👁️‍🗨️ De cursus is nu verborgen voor leerkrachten (conceptmodus).');
    }

    if (typeof window.saveElearningToCloud === 'function') {
        await window.saveElearningToCloud(cursus).catch(e => console.warn("Cloud update zichtbaarheid mislukt:", e));
    }
};

window.updateKalenderEnLijst = function() {
    const calendarGrid = document.getElementById('calendarGrid');
    const eventsList = document.getElementById('upcomingEventsList');
    if (!calendarGrid || !eventsList) return;

    let navDate = window._kalenderNavDate || new Date();
    const currentDate = new Date();
    const monthNames = ["Januari", "Februari", "Maart", "April", "Mei", "Juni", "Juli", "Augustus", "September", "Oktober", "November", "December"];
    const month = navDate.getMonth();
    const year = navDate.getFullYear();
    
    const monthText = document.getElementById('monthYearText');
    if (monthText) monthText.innerText = `${monthNames[month]} ${year}`;

    calendarGrid.querySelectorAll('.day').forEach(el => el.remove());

    const firstDayIndex = new Date(year, month, 1).getDay();
    const firstDay = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    for (let i = firstDay; i > 0; i--) {
        const d = document.createElement('div');
        d.classList.add('day', 'muted');
        d.innerText = daysInPrevMonth - i + 1;
        calendarGrid.appendChild(d);
    }

    let ingelogdeEmail = localStorage.getItem('ww_huidige_email') || "";
    const mijnKisten = reserveringen.filter(r => r.aanvragerEmail === ingelogdeEmail && r.status === "Geaccepteerd");
    let eventsArray = [];

    for (let i = 1; i <= daysInMonth; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('day');
        dayDiv.innerText = i;

        if (i === currentDate.getDate() && month === currentDate.getMonth() && year === currentDate.getFullYear()) {
            dayDiv.style.border = "2px solid #8CC63F";
            dayDiv.style.fontWeight = "bold";
        }

        periodes.forEach(per => {
            if (!per.start || !per.eind) return;
            const sParts = per.start.split('-');
            const eParts = per.eind.split('-');
            const sYear = parseInt(sParts[0]), sMonth = parseInt(sParts[1]) - 1, sDay = parseInt(sParts[2]);
            const eYear = parseInt(eParts[0]), eMonth = parseInt(eParts[1]) - 1, eDay = parseInt(eParts[2]);

            if (sDay === i && sMonth === month && sYear === year) {
                dayDiv.style.borderBottom = "4px solid #3b82f6";
                eventsArray.push({ dag: i, type: 'info', tekst: `Start: ${per.naam}`, subtekst: 'Begin uitleen', kleur: '#3b82f6' });
            }
            if (eDay === i && eMonth === month && eYear === year) {
                dayDiv.style.borderBottom = "4px solid #f59e0b";
                eventsArray.push({ dag: i, type: 'info', tekst: `Inleveren: ${per.naam}`, subtekst: 'Alles retour', kleur: '#f59e0b' });
            }
        });

        mijnKisten.forEach(res => {
            const per = periodes.find(p => p.id == res.periodeId);
            if (per && per.start && per.eind) {
                const sParts = per.start.split('-');
                const eParts = per.eind.split('-');
                const sYear = parseInt(sParts[0]), sMonth = parseInt(sParts[1]) - 1, sDay = parseInt(sParts[2]);
                const eYear = parseInt(eParts[0]), eMonth = parseInt(eParts[1]) - 1, eDay = parseInt(eParts[2]);

                if (sDay === i && sMonth === month && sYear === year) {
                    dayDiv.style.background = "rgba(140, 198, 63, 0.4)";
                    dayDiv.style.fontWeight = "bold";
                    eventsArray.push({ dag: i, type: 'actie', tekst: `Ophalen: ${res.kist}`, subtekst: `Start ${per.naam}`, kleur: '#8CC63F' });
                }
                if (eDay === i && eMonth === month && eYear === year) {
                    dayDiv.style.background = "rgba(239, 68, 68, 0.4)";
                    dayDiv.style.fontWeight = "bold";
                    eventsArray.push({ dag: i, type: 'actie', tekst: `Retour: ${res.kist}`, subtekst: `Einde ${per.naam}`, kleur: '#ef4444' });
                }
            }
        });

        calendarGrid.appendChild(dayDiv);
    }

    eventsArray.sort((a,b) => a.dag - b.dag);
    let eventsHTML = eventsArray.map(ev => `<div style="background: white; padding: 10px; border-left: 4px solid ${ev.kleur}; border-radius: 4px; margin-bottom: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);"><strong style="color: #1e293b;">${ev.tekst}</strong><br><span style="font-size: 12px; color: #64748b;">${ev.dag} ${monthNames[month]} - ${ev.subtekst}</span></div>`).join('');
    
    eventsList.innerHTML = eventsHTML === '' ? '<p style="font-size: 13px; color: #888;">Geen acties gepland in deze maand.</p>' : eventsHTML;

    if (!window._kalenderEventsBound) {
        const prevBtn = document.getElementById('prevMonthBtn');
        const nextBtn = document.getElementById('nextMonthBtn');
        if (prevBtn) prevBtn.addEventListener('click', () => { window._kalenderNavDate.setMonth(window._kalenderNavDate.getMonth() - 1); window.updateKalenderEnLijst(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { window._kalenderNavDate.setMonth(window._kalenderNavDate.getMonth() + 1); window.updateKalenderEnLijst(); });
        window._kalenderEventsBound = true;
    }
}
window._kalenderNavDate = new Date();

// ==========================================
// 6. FORMULIEREN EN MODALS
// ==========================================
document.addEventListener('submit', async (e) => { 
    const form = e.target; 
    if (['editLeskistForm', 'editLesideeForm', 'periodeForm', 'reserveForm', 'schoolForm', 'storingForm', 'editElearningForm'].includes(form.id)) { 
        e.preventDefault(); 
        const btn = form.querySelector('button[type="submit"]') || form.querySelector('button.btn-green-action') || form.querySelector('button'); 
        await verwerkFormulier(form.id, btn); 
    } 
});

async function verwerkFormulier(formId, btnElement) { 
    let originalText = "Opslaan"; 
    if (btnElement) { originalText = btnElement.innerText || "Opslaan"; btnElement.innerText = "Opslaan... ⏳"; btnElement.disabled = true; } 
    
    try { 
        if (formId === 'editLeskistForm') { 
            const rawId = getVal('editKistId'); 
            let imgData = (getVal('editAfbeelding', '') || '').trim(); 
            if (!imgData) imgData = defaultImg;

            // Als afbeelding een grote data URL is, comprimeer direct
            if (imgData.startsWith('data:image') && imgData.length > 180 * 1024 && typeof window.compressImage === 'function') {
                try {
                    imgData = await window.compressImage(imgData, 800, 600, 0.78);
                } catch(cErr) {
                    console.warn("Optimalisatie afbeelding voor opslaan:", cErr);
                }
            }

            let kistId = rawId ? parseInt(rawId) : Date.now(); 

            // Wacht op eventueel net gekozen bestanden in het input element
            const pdfFileInput = document.getElementById('editPdfFiles');
            if (pdfFileInput && pdfFileInput.files && pdfFileInput.files.length > 0) {
                for (let f = 0; f < pdfFileInput.files.length; f++) {
                    const file = pdfFileInput.files[f];
                    const alreadyInCurrent = currentPdfs.some(p => p.naam === file.name);
                    if (!alreadyInCurrent) {
                        const fileSizeStr = file.size > 1024 * 1024 
                            ? (file.size / (1024 * 1024)).toFixed(1) + ' MB' 
                            : Math.max(1, Math.round(file.size / 1024)) + ' KB';
                        const fileId = 'pdf_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
                        const dataUrl = await new Promise((resolve) => {
                            const r = new FileReader();
                            r.onload = (e) => resolve(e.target.result);
                            r.onerror = () => resolve(null);
                            r.readAsDataURL(file);
                        });
                        if (dataUrl) {
                            if (typeof AttachmentStore !== 'undefined' && AttachmentStore.setFile) {
                                await AttachmentStore.setFile(fileId, {
                                    fileId: fileId,
                                    naam: file.name,
                                    type: file.type || 'application/pdf',
                                    grootte: fileSizeStr,
                                    data: dataUrl
                                });
                            }
                            currentPdfs.push({
                                fileId: fileId,
                                naam: file.name,
                                type: file.type || 'application/pdf',
                                grootte: fileSizeStr,
                                data: dataUrl
                            });
                        }
                    }
                }
                pdfFileInput.value = '';
            }

            const kistPdfs = (currentPdfs && Array.isArray(currentPdfs)) ? JSON.parse(JSON.stringify(currentPdfs)) : [];
            const newData = { 
                id: kistId, 
                naam: getVal('editNaam', 'Naamloos Materiaal'), 
                tag: getVal('editTag'), 
                doelgroep: getVal('editDoelgroep'), 
                kerndoelen: getVal('editKerndoelen'), 
                beschrijving: getVal('editBeschrijving'), 
                inhoud: getVal('editInhoud'), 
                videoUrl: getVal('editVideo'), 
                externeLink: (getVal('editExterneLink', '') || '').trim(),
                externeLinkTitel: (getVal('editExterneLinkTitel', '') || '').trim(),
                galerij: Array.isArray(currentGalerijFotos) ? [...currentGalerijFotos] : [],
                beschikbaar: getCheck('editBeschikbaar', true), 
                afbeelding: imgData, 
                pdfs: kistPdfs 
            }; 
            verwijderdeMaterialen = verwijderdeMaterialen.filter(vm => vm !== String(kistId));
            localStorage.setItem('ww_verwijderde_materialen_v1', JSON.stringify(verwijderdeMaterialen));
            if (window.syncVerwijderdeItemsToCloud) window.syncVerwijderdeItemsToCloud().catch(console.warn);

            if (typeof AttachmentStore !== 'undefined' && AttachmentStore.setFile && imgData) {
                AttachmentStore.setFile(`img_${kistId}`, { id: `img_${kistId}`, data: imgData }).catch(() => {});
            }

            const idx = leskisten.findIndex(k => String(k.id) === String(kistId));
            const oudeNaam = idx > -1 ? (leskisten[idx].naam || '').trim() : '';
            const nieuweNaam = (newData.naam || '').trim();
            if(idx > -1) leskisten[idx] = { ...leskisten[idx], ...newData }; else leskisten.push(newData); 
            leskisten.sort((a, b) => (a.naam || '').localeCompare((b.naam || ''), 'nl', { sensitivity: 'base', numeric: true }));

            // Als een materiaal hernoemd is, werk dan direct alle gekoppelde reserveringen + bezetting bij
            if (oudeNaam && nieuweNaam && oudeNaam.toLowerCase() !== nieuweNaam.toLowerCase()) {
                const normOud = oudeNaam.toLowerCase().replace(/\s+/g, ' ').trim();
                reserveringen.forEach(r => {
                    if (!r) return;
                    const matchId = r.kistId != null && String(r.kistId) === String(kistId);
                    const matchNaam = (r.kist || '').toLowerCase().replace(/\s+/g, ' ').trim() === normOud;
                    if (matchId || matchNaam) {
                        r.kist = nieuweNaam;
                        r.kistId = kistId;
                        if (window.updateChecklistInCloud && r.id != null) {
                            window.updateChecklistInCloud(r.id, { kist: nieuweNaam, kistId: kistId }).catch(e => console.warn("Hernoemen reservering:", e));
                        }
                    }
                });
            }

            slaDataOp(); 
            if(window.renderBeheerdersTabellen) window.renderBeheerdersTabellen(); 
            if(window.renderReserveringsGrid) window.renderReserveringsGrid(); 
            window.sluitAlleModals(); 
            
            // Sla eerst op in de cloud voordat de alert dialoog verschijnt
            if(window.saveMateriaalToCloud) {
                await window.saveMateriaalToCloud(rawId, newData, imgData, kistPdfs).catch(err => console.error("Cloud opslag materiaal fout:", err));
            }
            if (btnElement) { btnElement.innerText = originalText; btnElement.disabled = false; }
            alert("✅ Materiaal en bijlagen succesvol opgeslagen!");
        } else if (formId === 'editLesideeForm') { 
            const rawId = getVal('editLesideeId'); 
            const ideeId = rawId ? parseInt(rawId) : Date.now(); 
            const kistIdVal = getVal('editLesideeKistSelect');
            const kerndoelenRaw = getVal('editLesideeDgKerndoelen');
            const kerndoelenArr = kerndoelenRaw ? kerndoelenRaw.split('\n').map(s => s.trim()).filter(Boolean) : [];
            const doelgroepVal = getVal('editLesideeDoelgroep', 'Groep 5-6 (Midden/Bovenbouw)');

            const existingIdee = lesideeen.find(i => i.id == ideeId) || {};
            const existingLb = existingIdee.lesbrief || {};

            let kistObj = null;
            if (kistIdVal) {
                kistObj = leskisten.find(k => k.id == kistIdVal);
            }

            const newData = { 
                id: ideeId, 
                titel: getVal('editLesideeTitel', 'Naamloos Idee'), 
                categorie: getVal('editLesideeCategorie', 'Wonderwijs'), 
                kistId: kistIdVal ? parseInt(kistIdVal) : (existingIdee.kistId || null),
                kistNaam: kistObj ? kistObj.naam : (existingIdee.kistNaam || ''),
                doelgroep: doelgroepVal,
                bouw: doelgroepVal,
                moeilijkheid: getVal('editLesideeMoeilijkheid', 'Gemiddeld ⭐⭐'),
                beschrijving: getVal('editLesideeBeschrijving'), 
                link: getVal('editLesideeLink'),
                bestanden: (currentLesideeFiles && currentLesideeFiles.length > 0) ? currentLesideeFiles : (existingIdee.bestanden || []),
                lesbrief: {
                    tijd: getVal('editLesideeTijd', existingLb.tijd || '60 min'),
                    organisatie: getVal('editLesideeOrganisatie', existingLb.organisatie || 'In tweetallen'),
                    dgDoelen: {
                        domein: getVal('editLesideeDgDomein', (existingLb.dgDoelen && existingLb.dgDoelen.domein) || 'Wonderwijs Digitale Geletterdheid'),
                        kerndoelenWonderwijs: kerndoelenArr.length > 0 ? kerndoelenArr : ((existingLb.dgDoelen && existingLb.dgDoelen.kerndoelenWonderwijs) || []),
                        leerlingDoelen: getVal('editLesideeDgLeerlingDoelen', (existingLb.dgDoelen && existingLb.dgDoelen.leerlingDoelen) || '')
                    },
                    kistMateriaal: getVal('editLesideeKistMateriaal', existingLb.kistMateriaal || (kistObj ? kistObj.naam : '')),
                    klasMateriaal: getVal('editLesideeKlasMateriaal', existingLb.klasMateriaal || 'Tablets of laptops, digibord'),
                    voorbereiding: getVal('editLesideeVoorbereiding', existingLb.voorbereiding || 'Zet de materialen klaar en controleer de acculading.'),
                    inleiding: getVal('editLesideeInleiding', existingLb.inleiding || 'Introduceer het onderwerp en activeer voorkennis bij de leerlingen.'),
                    kern: getVal('editLesideeKern', existingLb.kern || 'Leerlingen gaan actief en zelfstandig of in tweetallen aan de slag met de opdracht.'),
                    afsluiting: getVal('editLesideeAfsluiting', existingLb.afsluiting || 'Presenteer resultaten klassikaal en bespreek wat er goed ging en wat beter kon.'),
                    differentiatie: {
                        uitdaging: getVal('editLesideeDiffUitdaging', (existingLb.differentiatie && existingLb.differentiatie.uitdaging) || ''),
                        ondersteuning: getVal('editLesideeDiffOndersteuning', (existingLb.differentiatie && existingLb.differentiatie.ondersteuning) || '')
                    }
                }
            }; 
            const idx = lesideeen.findIndex(i => i.id == ideeId); 
            if(idx > -1) lesideeen[idx] = { ...lesideeen[idx], ...newData }; else lesideeen.push(newData); 
            slaDataOp(); 
            if(window.renderBeheerdersTabellen) window.renderBeheerdersTabellen(); 
            if(window.renderLesideeenGrid) window.renderLesideeenGrid(); 
            window.sluitAlleModals(); 
            if (btnElement) { btnElement.innerText = originalText; btnElement.disabled = false; }
            alert("✅ Lesidee inclusief bijlagen en leerlijndoelen succesvol opgeslagen!"); 
            if(window.saveLesideeToCloud) {
                window.saveLesideeToCloud(newData).catch(err => console.error("Cloud opslag lesidee fout:", err));
            }
        } else if (formId === 'periodeForm') { 
            const rawId = getVal('editPeriodeId'); 
            const perId = rawId ? parseInt(rawId) : Date.now(); 
            const newData = { id: perId, naam: getVal('periodeNaam', 'Naamloze Periode'), start: getVal('periodeStart'), eind: getVal('periodeEind') }; 
            const idx = periodes.findIndex(p => p.id == perId); 
            if(idx > -1) periodes[idx] = { ...periodes[idx], ...newData }; else periodes.push(newData); 
            slaDataOp(); 
            if(window.renderBeheerdersTabellen) window.renderBeheerdersTabellen(); 
            window.sluitAlleModals(); 
            if (btnElement) { btnElement.innerText = originalText; btnElement.disabled = false; }
            if(window.updateKalenderEnLijst) window.updateKalenderEnLijst(); 
            alert("✅ Periode succesvol opgeslagen!"); 
            if(window.savePeriodeToCloud) window.savePeriodeToCloud(newData).catch(console.error); 
        } else if (formId === 'schoolForm') { 
            const rawId = getVal('editSchoolId'); 
            const schoolId = rawId ? parseInt(rawId) : Date.now(); 
            const newData = { id: schoolId, naam: getVal('schoolNaam', 'Naamloze School') }; 
            const idx = scholen.findIndex(s => s.id == schoolId); 
            if(idx > -1) scholen[idx] = { ...scholen[idx], ...newData }; else scholen.push(newData); 
            slaDataOp(); 
            if(window.renderBeheerdersTabellen) window.renderBeheerdersTabellen(); 
            window.sluitAlleModals(); 
            if (btnElement) { btnElement.innerText = originalText; btnElement.disabled = false; }
            alert("✅ Locatie succesvol opgeslagen!"); 
            if(window.saveSchoolToCloud) window.saveSchoolToCloud(newData).catch(console.error); 
        } else if (formId === 'reserveForm') { 
            const kistNaam = getVal('geselecteerdeKistNaam', 'Onbekende Kist'); 
            const kistId = getVal('geselecteerdeKistId', ''); 
            const gekozenPeriodeId = parseInt(getVal('periodeSelect', '0')); 
            const gekozenSchool = getVal('schoolSelect'); 
            const opmerking = (getVal('reserveOpmerking', '') || '').trim();
            
            if(!gekozenPeriodeId || !gekozenSchool) { 
                alert("⚠️ Selecteer alstublieft een school en een beschikbare periode."); 
                if (btnElement) { btnElement.innerText = originalText; btnElement.disabled = false; } 
                return; 
            } 
            
            // CONTROLE: Voorkom dubbele reservering voor dezelfde periode
            if (typeof window.isKistGereserveerdInPeriode === 'function' && window.isKistGereserveerdInPeriode(kistNaam, gekozenPeriodeId, kistId)) {
                alert(`⚠️ Helaas! Dit lesmateriaal ('${kistNaam}') is in deze periode al gereserveerd door een andere collega.\n\nHet kan daarom niet dubbel worden geboekt. Kies alstublieft een andere periode of een ander lesmateriaal.`);
                if (btnElement) { btnElement.innerText = originalText; btnElement.disabled = false; }
                return;
            }
            
            const huidigeNaam = localStorage.getItem('ww_huidige_leerkracht') || "Onbekend";
            const huidigeEmail = localStorage.getItem('ww_huidige_email') || "Onbekend";

            const gekozenPeriodeObj = periodes.find(p => p.id == gekozenPeriodeId || String(p.id) === String(gekozenPeriodeId));
            const gekozenPeriodeNaam = gekozenPeriodeObj ? gekozenPeriodeObj.naam : `Periode ${gekozenPeriodeId} schooljaar 2026/2027`;

            const nieuweReservering = { 
                id: Date.now(), 
                kist: kistNaam, 
                kistId: kistId || null,
                leerkracht: huidigeNaam, 
                aanvragerEmail: huidigeEmail, 
                school: gekozenSchool, 
                periodeId: gekozenPeriodeId, 
                periode: gekozenPeriodeNaam,
                periodeNaam: gekozenPeriodeNaam,
                status: "In afwachting",
                toelichting: opmerking,
                opmerking: opmerking,
                aangevraagdOp: new Date().toISOString()
            }; 
            
            reserveringen.push(nieuweReservering); 
            slaDataOp(); 
            if(window.renderBeheerdersTabellen) window.renderBeheerdersTabellen(); 
            if(window.updateKalenderEnLijst) window.updateKalenderEnLijst(); 
            if(window.renderMijnReserveringen) window.renderMijnReserveringen(); 
            if(window.renderReserveringsGrid) window.renderReserveringsGrid();
            let cloudGelukt = true;
            if(window.addReserveringToCloud) {
                try {
                    await window.addReserveringToCloud(nieuweReservering);
                } catch (cloudErr) {
                    cloudGelukt = false;
                    console.error("Cloud opslag reservering fout:", cloudErr);
                    reserveringen = reserveringen.filter(r => String(r.id) !== String(nieuweReservering.id));
                    slaDataOp();
                    if(window.renderBeheerdersTabellen) window.renderBeheerdersTabellen();
                    if(window.renderMijnReserveringen) window.renderMijnReserveringen();
                    if(window.renderReserveringsGrid) window.renderReserveringsGrid();
                    alert('❌ Opslaan naar de server duurde te lang of is geweigerd: ' + (cloudErr.message || cloudErr) + '\n\nVervers de pagina (of log opnieuw in) en probeer het nogmaals.');
                    return;
                }
            }
            
            window.sluitAlleModals(); 
            const formObj = document.getElementById('reserveForm'); 
            if (formObj) formObj.reset(); 
            const opmInput = document.getElementById('reserveOpmerking');
            if (opmInput) opmInput.value = '';
            if (cloudGelukt) alert('✅ Aanvraag is gelukt en is direct zichtbaar op je dashboard!'); 
       } else if (formId === 'storingForm') { 
        const kistSelect = getVal('storingKist'); 
        const soortMelding = getVal('storingSoort'); 
        const beschrijving = getVal('storingBeschrijving'); 
        const imgData = getVal('storingFotoData', ''); 
        
        if(!kistSelect || !soortMelding || !beschrijving) { 
            alert("⚠️ Vul alstublieft alle verplichte velden in."); 
            if (btnElement) { btnElement.innerText = originalText; btnElement.disabled = false; } 
            return; 
        } 
        
        const melderNaam = localStorage.getItem('ww_huidige_leerkracht') || "Onbekende Leerkracht";
        const melderEmail = localStorage.getItem('ww_huidige_email') || "Onbekend";

        const nieuweMelding = { 
            id: Date.now(), 
            kist: kistSelect, 
            soort: soortMelding, 
            beschrijving: beschrijving, 
            foto: imgData, 
            leerkracht: melderNaam, 
            datum: new Date().toLocaleDateString('nl-NL'), 
            status: 'Open' 
        }; 
        
        meldingen.push(nieuweMelding); 
        slaDataOp(); 
        if(window.renderBeheerdersTabellen) window.renderBeheerdersTabellen(); 
        if(window.saveMeldingToCloud) window.saveMeldingToCloud(nieuweMelding).catch(console.error); 
        
        window.sluitAlleModals(); 
        if (btnElement) { btnElement.innerText = originalText; btnElement.disabled = false; }
        const formObj = document.getElementById('storingForm'); 
        if(formObj) formObj.reset(); 
        if(document.getElementById('storingFotoPreview')) document.getElementById('storingFotoPreview').innerHTML = ''; 
        if(document.getElementById('storingFotoData')) document.getElementById('storingFotoData').value = ''; 
        
        // Maak de e-mail op en open direct Microsoft 365 Outlook
        const mailOnderwerp = `Storing / Schade: ${kistSelect}`;
        const mailBody = 
`Beste beheerder,

Er is zojuist een nieuwe storingsmelding gedaan via het Verwonderlab Portaal.

Materiaal: ${kistSelect}
Soort melding: ${soortMelding}
Gemeld door: ${melderNaam} (${melderEmail})

Beschrijving:
${beschrijving}

(De eventuele foto en huidige status kun je bekijken in het Beheerders Dashboard)`;
        
        if (typeof window.openInOutlook === 'function') {
            window.openInOutlook("verwonderlab@wonderwijs.nl", mailOnderwerp, mailBody);
        } else {
            window.location.href = `mailto:verwonderlab@wonderwijs.nl?subject=${encodeURIComponent(mailOnderwerp)}&body=${encodeURIComponent(mailBody)}`;
        }

        alert('✅ Je melding is opgeslagen in het systeem en Outlook wordt nu geopend om de melding te versturen!'); 
    } else if (formId === 'editElearningForm') {
        if (typeof window.syncAllLessonsFromDOM === 'function') {
            window.syncAllLessonsFromDOM();
        }

        const rawId = getVal('editElearningId');
        const cId = rawId ? parseInt(rawId) : Date.now();
        let thumb = (getVal('editElearningThumbnail', '') || '').trim();
        if (thumb.startsWith('data:image') && typeof window.compressImage === 'function') {
            try {
                thumb = await window.compressImage(thumb, 500, 375, 0.65);
            } catch(e) {}
        }
        const rawSkills = getVal('editElearningSkills', '');
        const keySkills = rawSkills 
            ? rawSkills.split(',').map(s => s.trim()).filter(Boolean) 
            : ['Didactiek', 'Digitale Geletterdheid'];
        const certificaatTitel = getVal('editElearningCertificaatTitel', 'Wonderwijs E-Learning Certificaat');
        const lessen = Array.isArray(window.adminHuidigeLessen) && window.adminHuidigeLessen.length > 0
            ? JSON.parse(JSON.stringify(window.adminHuidigeLessen))
            : [];

        const cursusData = {
            id: cId,
            titel: getVal('editElearningTitel', 'Naamloze Cursus'),
            categorie: getVal('editElearningCategorie', 'Creatieve Tools'),
            niveau: getVal('editElearningNiveau', 'Leerkrachten PO'),
            duur: getVal('editElearningDuur', '45 min'),
            auteur: getVal('editElearningAuteur', 'Wonderwijs'),
            thumbnail: thumb || 'Verwonderlab.jpg',
            videoUrl: (getVal('editElearningVideo', '') || '').trim(),
            omschrijving: getVal('editElearningOmschrijving', ''),
            leerdoelen: getVal('editElearningLeerdoelen', ''),
            cursusUrl: (getVal('editElearningCursusUrl', 'https://wonderwijs.nl') || 'https://wonderwijs.nl').trim(),
            keySkills: keySkills,
            certificaatTitel: certificaatTitel,
            lessen: lessen,
            laatsteUpdate: new Date().toISOString()
        };
        
        verwijderdeElearning = (verwijderdeElearning || []).filter(v => v !== String(cId));
        localStorage.setItem('ww_verwijderde_elearning_v1', JSON.stringify(verwijderdeElearning));
        
        const idx = (elearningCursussen || []).findIndex(c => String(c.id) === String(cId));
        if (idx > -1) {
            cursusData.zichtbaar = elearningCursussen[idx].zichtbaar !== undefined ? elearningCursussen[idx].zichtbaar : true;
            elearningCursussen[idx] = { ...elearningCursussen[idx], ...cursusData };
        } else {
            cursusData.zichtbaar = true;
            elearningCursussen.push(cursusData);
        }
        slaDataOp();
        if (window.renderBeheerdersTabellen) window.renderBeheerdersTabellen();
        if (window.renderElearningGrid) window.renderElearningGrid();
        
        if (window.saveElearningToCloud) {
            try {
                await window.saveElearningToCloud(cursusData);
            } catch(cloudErr) {
                console.error("Cloud save fout:", cloudErr);
                alert("⚠️ Let op: De cursus is lokaal in je browser opgeslagen, maar synchronisatie met de cloud gaf een melding: " + (cloudErr.message || cloudErr));
            }
        }

        window.sluitAlleModals();
        try { localStorage.removeItem('ww_elearning_draft_backup'); } catch(e) {}
        if (btnElement) { btnElement.innerText = originalText; btnElement.disabled = false; }
        alert("✅ E-Learning cursus en alle lessen succesvol opgeslagen!");
    }
    } catch(err) { 
        alert("❌ Er is iets misgegaan tijdens het verwerken: " + err.message); 
        console.error(err); 
    } finally { 
        if (btnElement) { btnElement.innerText = originalText; btnElement.disabled = false; } 
    } 
}

// Hulpmiddelen
window.filterDocentKisten = function(doelgroep) { actieveDocentFilter = doelgroep; document.querySelectorAll('#docentKistFilters .filter-btn').forEach(btn => { btn.style.background = btn.innerText.includes(doelgroep) ? (doelgroep === 'Favorieten' ? '#ef4444' : '#8CC63F') : 'white'; btn.style.color = btn.innerText.includes(doelgroep) ? 'white' : '#64748b'; }); if(window.renderReserveringsGrid) window.renderReserveringsGrid(); };
window.zoekDocentKisten = function() { const input = document.getElementById('docentKistZoekInput'); if(input) { actieveDocentZoekterm = input.value.toLowerCase(); if(window.renderReserveringsGrid) window.renderReserveringsGrid(); } };
window.toggleFavoriet = function(id, event) { event.stopPropagation(); if(mijnFavorieten.includes(id)) { mijnFavorieten = mijnFavorieten.filter(favId => favId !== id); } else { mijnFavorieten.push(id); } slaDataOp(); if(window.renderReserveringsGrid) window.renderReserveringsGrid(); };
window.sluitAlleModals = function() { 
    document.querySelectorAll('.modal').forEach(m => m.style.display = 'none'); 
    const vid = document.getElementById('modalVideo'); 
    if(vid) vid.src = ""; 
    document.querySelectorAll('form button[type="submit"], form button.btn-green-action').forEach(b => {
        b.disabled = false;
        if (b.innerText.includes('...')) b.innerText = "Opslaan";
    });
}; 
window.onclick = function(event) { if (event.target.classList.contains('modal')) window.sluitAlleModals(); };
window.switchAdminTab = function(tabId, btnElement) { 
    document.querySelectorAll('.admin-tab-content').forEach(el => el.style.display = 'none'); 
    const target = document.getElementById(tabId);
    if(target) target.style.display = 'block'; 
    document.querySelectorAll('.admin-tab-btn').forEach(btn => btn.classList.remove('active')); 
    if(btnElement) btnElement.classList.add('active'); 
    
    if (tabId === 'tab-statistieken' && typeof window.renderStatistiekenTab === 'function') {
        window.renderStatistiekenTab();
    }
    if (tabId === 'tab-reserveringen' && typeof window.renderBeheerdersTabellen === 'function') {
        window.renderBeheerdersTabellen();
    }
    if (tabId === 'tab-feedbackformulier' && typeof window.renderFeedbackConfigTab === 'function') {
        window.renderFeedbackConfigTab();
    }
    if (tabId === 'tab-emailtemplate' && typeof window.laadEmailTemplatesInAdmin === 'function') {
        window.laadEmailTemplatesInAdmin();
    }
    if (tabId === 'tab-menubeheer' && typeof window.renderMenuBeheerTab === 'function') {
        window.renderMenuBeheerTab();
    }
    if ((tabId === 'tab-elearning' || tabId === 'tab-leskisten' || tabId === 'tab-reserveringen') && typeof window.renderBeheerdersTabellen === 'function') {
        window.renderBeheerdersTabellen();
    }
    if (tabId === 'tab-elearning' && typeof window.renderAdminMedewerkersVoortgang === 'function') {
        window.renderAdminMedewerkersVoortgang();
    }
    if (tabId === 'tab-zwartelijst' && typeof window.renderZwarteLijstTab === 'function') {
        window.renderZwarteLijstTab();
    }
    if (tabId === 'tab-beschikbaarheid' && typeof window.renderAdminBeschikbaarheidTab === 'function') {
        window.renderAdminBeschikbaarheidTab();
    }
};


// ==========================================
// MATERIALEN & RESERVERINGEN FILTERING
// ==========================================
window.filterMaterialen = function() {
    const searchEl = document.getElementById('searchMateriaal');
    const doelgroepEl = document.getElementById('filterDoelgroep');
    const statusEl = document.getElementById('filterStatus');
    const searchInput = (searchEl ? searchEl.value : '').toLowerCase().trim();
    const doelgroepFilter = doelgroepEl ? doelgroepEl.value : 'Alle';
    const statusFilter = statusEl ? statusEl.value : 'Alle';

    const rows = document.querySelectorAll('#adminLeskistenBody tr');
    rows.forEach(row => {
        if (!row.cells || row.cells.length < 3) return;
        const naamTekst = (row.cells[1].innerText || '').toLowerCase();
        const doelgroepEnStatusTekst = row.cells[2].innerText || '';

        const matchSearch = !searchInput || naamTekst.includes(searchInput);
        const matchDoelgroep = doelgroepFilter === 'Alle' || doelgroepEnStatusTekst.includes(doelgroepFilter);
        const matchStatus = statusFilter === 'Alle' ||
            (statusFilter === 'Actief' && doelgroepEnStatusTekst.includes('Actief')) ||
            (statusFilter === 'Reparatie' && doelgroepEnStatusTekst.includes('In reparatie'));

        row.style.display = (matchSearch && matchDoelgroep && matchStatus) ? '' : 'none';
    });
};

window.filterAdminReserveringen = function() {
    if (typeof window.renderBeheerdersTabellen === 'function') {
        window.renderBeheerdersTabellen();
    }
};

window.normaliseerMateriaalVergelijk = function(naam) {
    return String(naam || '')
        .toLowerCase()
        .replace(/\bnr\.?\s*/g, ' ')
        .replace(/[:\-–—()]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
};

window.vindPassendMateriaalVoorReservering = function(r) {
    if (!r || !Array.isArray(leskisten) || leskisten.length === 0) return null;
    if (r.kistId != null) {
        const byId = leskisten.find(k => k && String(k.id) === String(r.kistId));
        if (byId) return byId;
    }
    const raw = (r.kist || '').toLowerCase().replace(/\s+/g, ' ').trim();
    const exact = leskisten.find(k => k && (k.naam || '').toLowerCase().replace(/\s+/g, ' ').trim() === raw);
    if (exact) return exact;

    const normRes = window.normaliseerMateriaalVergelijk(r.kist);
    if (!normRes) return null;
    const normExact = leskisten.find(k => k && window.normaliseerMateriaalVergelijk(k.naam) === normRes);
    if (normExact) return normExact;

    // Kijk of alleen accenten/nummers overeenkomen (bijv. '3d printer nr 1' -> '3d printer 1')
    const numMatchRes = normRes.match(/\b(\d+)\b/);
    const numRes = numMatchRes ? numMatchRes[1] : null;
    const woordenRes = normRes.replace(/\b\d+\b/g, '').trim().split(' ').filter(w => w.length > 1);
    const kandidaten = leskisten.filter(k => {
        if (!k || !k.naam) return false;
        const normKist = window.normaliseerMateriaalVergelijk(k.naam);
        const numMatchK = normKist.match(/\b(\d+)\b/);
        const numK = numMatchK ? numMatchK[1] : null;
        if (numRes && numK && numRes !== numK) return false;
        return woordenRes.length > 0 && woordenRes.every(w => normKist.includes(w));
    });
    return kandidaten.length === 1 ? kandidaten[0] : null;
};

window.openMateriaalKoppelModal = function() {
    const afwijkingen = (reserveringen || []).filter(r => {
        if (!r) return false;
        const kistObj = window.vindPassendMateriaalVoorReservering(r);
        const actueleNaam = kistObj ? kistObj.naam : null;
        const exactInLijst = leskisten.some(k => k && k.naam === r.kist && String(k.id) === String(r.kistId));
        return !exactInLijst || (actueleNaam && actueleNaam !== r.kist);
    });

    if (afwijkingen.length === 0) {
        alert("✅ Alle reserveringen staan al gekoppeld aan de exacte, actuele materiaalnamen!");
        return;
    }

    let modal = document.getElementById('materiaalKoppelModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'materiaalKoppelModal';
        modal.className = 'modal modal-large';
        document.body.appendChild(modal);
    }

    const optiesHtml = (selectedId) => [
        `<option value="">-- Kies actueel materiaal --</option>`,
        ...leskisten.map(k => `<option value="${escapeHtml(String(k.id))}" ${String(k.id) === String(selectedId) ? 'selected' : ''}>${escapeHtml(k.naam)}</option>`)
    ].join('');

    modal.innerHTML = `
        <div class="modal-content" style="max-width: 820px; max-height: 88vh; overflow-y: auto;">
            <span class="close-btn" onclick="document.getElementById('materiaalKoppelModal').style.display='none'">&times;</span>
            <h2 style="margin-top: 0;">🔗 Reserveringen koppelen aan actuele materialen</h2>
            <p style="font-size: 13.5px; color: #64748b; margin-bottom: 16px;">
                Onderstaande ${afwijkingen.length} reservering(en) hebben nog een oude materiaalnaam of missen een koppeling. De slimme herkenning heeft de juiste match al vooringevuld.
            </p>
            <div style="overflow-x: auto; border: 1px solid #e2e8f0; border-radius: 12px; margin-bottom: 18px;">
                <table class="data-table" style="width: 100%;">
                    <thead>
                        <tr>
                            <th>Reservering</th>
                            <th>Huidige naam in reservering</th>
                            <th>Nieuw actueel materiaal</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${afwijkingen.map(r => {
                            const match = window.vindPassendMateriaalVoorReservering(r);
                            const per = periodes.find(p => p.id == r.periodeId);
                            return `
                            <tr data-res-id="${escapeHtml(String(r.id))}">
                                <td style="font-size: 12.5px;">
                                    <strong>${escapeHtml(r.leerkracht || 'Onbekend')}</strong><br>
                                    <span style="color: #64748b;">${escapeHtml(per ? per.naam : (r.periode || ''))}</span>
                                </td>
                                <td style="font-size: 13px; color: #b45309; font-weight: 600;">${escapeHtml(r.kist || '-')}</td>
                                <td>
                                    <select class="koppel-materiaal-select" data-res-id="${escapeHtml(String(r.id))}" style="width: 100%; padding: 8px 10px; border-radius: 8px; border: 1.5px solid #cbd5e1; font-size: 13px;">
                                        ${optiesHtml(match ? match.id : '')}
                                    </select>
                                </td>
                            </tr>`;
                        }).join('')}
                    </tbody>
                </table>
            </div>
            <div style="display: flex; justify-content: flex-end; gap: 10px;">
                <button type="button" class="pill-btn secondary" onclick="document.getElementById('materiaalKoppelModal').style.display='none'">Annuleren</button>
                <button type="button" id="btnSlaMateriaalKoppelingOp" class="btn-green-action" onclick="window.pasMateriaalKoppelingenToe()">✅ Alles opslaan &amp; gelijk trekken</button>
            </div>
        </div>
    `;
    modal.style.display = 'flex';
};

window.pasMateriaalKoppelingenToe = async function() {
    const btn = document.getElementById('btnSlaMateriaalKoppelingOp');
    if (btn) { btn.disabled = true; btn.innerText = 'Opslaan... ⏳'; }
    let bijgewerkt = 0;
    const selects = document.querySelectorAll('#materiaalKoppelModal .koppel-materiaal-select');
    for (const sel of selects) {
        const resId = sel.getAttribute('data-res-id');
        const kistId = sel.value;
        if (!resId || !kistId) continue;
        const kistObj = leskisten.find(k => String(k.id) === String(kistId));
        const resObj = reserveringen.find(r => String(r.id) === String(resId));
        if (!kistObj || !resObj) continue;
        resObj.kist = kistObj.naam;
        resObj.kistId = kistObj.id;
        if (window.updateChecklistInCloud) {
            await window.updateChecklistInCloud(resObj.id, { kist: kistObj.naam, kistId: kistObj.id }).catch(e => console.warn("Koppeling opslaan:", e));
        }
        bijgewerkt++;
    }
    slaDataOp();
    if (typeof window.renderBeheerdersTabellen === 'function') window.renderBeheerdersTabellen();
    if (typeof window.renderReserveringsGrid === 'function') window.renderReserveringsGrid();
    const modal = document.getElementById('materiaalKoppelModal');
    if (modal) modal.style.display = 'none';
    alert(`✅ ${bijgewerkt} reservering(en) zijn nu gekoppeld aan de actuele materiaalnamen!`);
};

window.resetAdminReserveringFilters = function() {
    const p = document.getElementById('adminFilterPeriode');
    const s = document.getElementById('adminFilterStatus');
    const sch = document.getElementById('adminFilterSchool');
    const z = document.getElementById('adminFilterZoek');
    if (p) p.value = 'Alle';
    if (s) s.value = 'Alle';
    if (sch) sch.value = 'Alle';
    if (z) z.value = '';
    window.filterAdminReserveringen();
};

window.downloadReserveringenPDF = function() {
    const list = window._laatstGefilterdeReserveringen || reserveringen;
    if (!list || list.length === 0) {
        alert("⚠️ Er zijn momenteel geen reserveringen om als PDF te exporteren.");
        return;
    }

    const filterPeriodeSelect = document.getElementById('adminFilterPeriode');
    const periodeFilterVal = (filterPeriodeSelect && filterPeriodeSelect.selectedIndex >= 0) ? filterPeriodeSelect.options[filterPeriodeSelect.selectedIndex].text : 'Alle Periodes';
    const statusFilterVal = document.getElementById('adminFilterStatus') ? document.getElementById('adminFilterStatus').value : 'Alle';
    const schoolFilterVal = document.getElementById('adminFilterSchool') ? document.getElementById('adminFilterSchool').value : 'Alle';
    
    let filterOmschrijving = [];
    if (periodeFilterVal && !periodeFilterVal.includes('Alle Periodes')) filterOmschrijving.push(`Periode: ${periodeFilterVal}`);
    if (statusFilterVal && statusFilterVal !== 'Alle') filterOmschrijving.push(`Status: ${statusFilterVal}`);
    if (schoolFilterVal && schoolFilterVal !== 'Alle') filterOmschrijving.push(`Locatie: ${schoolFilterVal}`);
    const filterSubtitel = filterOmschrijving.length > 0 ? filterOmschrijving.join(' &bull; ') : 'Alle periodes en locaties';

    const datumNu = new Date().toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    let rowsHtml = list.map((r, idx) => {
        const per = periodes.find(p => p.id == r.periodeId);
        const perTekst = per ? `<strong>${per.naam}</strong><br><span style="font-size: 11px; color: #64748b;">${window.formatteerDatumNL(per.start)} t/m ${window.formatteerDatumNL(per.eind)}</span>` : 'Onbekend';
        
        let statusKleur = r.status === 'Geaccepteerd' ? '#16a34a' : (r.status === 'Afgewezen' ? '#dc2626' : '#d97706');
        let statusBadge = `<span style="background: ${statusKleur}; color: white; padding: 3px 8px; border-radius: 10px; font-size: 11px; font-weight: bold; display: inline-block;">${r.status}</span>`;

        let checklistItems = [];
        if (r.klaar) checklistItems.push('📦 Klaargezet');
        if (r.opgehaald) checklistItems.push('🤝 Opgehaald');
        if (r.nietOpgehaald) checklistItems.push('🚫 Niet opgehaald');
        if (r.ingeleverd) checklistItems.push('🔙 Ingeleverd');
        if (r.compleet) checklistItems.push('✅ Compleet');
        if (r.schade) checklistItems.push('⚠️ Schade');
        let checklistTekst = checklistItems.length > 0 ? `<div style="font-size: 11px; color: #334155; margin-top: 3px;">${checklistItems.join(' &bull; ')}</div>` : '';
        let opmPrint = (r.opmerking || r.toelichting || '').trim();
        let toelichtingTekst = opmPrint ? `<div style="font-size: 11px; color: #78350f; background: #fef3c7; border: 1px solid #fde68a; padding: 2px 6px; border-radius: 4px; font-style: italic; margin-top: 3px;">💬 "${escapeHtml(opmPrint)}"</div>` : '';

        return `
        <tr style="border-bottom: 1px solid #e2e8f0; background: ${idx % 2 === 0 ? '#ffffff' : '#f8fafc'};">
            <td style="padding: 10px 12px; font-weight: bold; color: #1e293b; vertical-align: top;">${escapeHtml(r.kist)}</td>
            <td style="padding: 10px 12px; vertical-align: top;">
                <div style="font-weight: 600; color: #0f172a;">${escapeHtml(r.leerkracht || 'Onbekend')}</div>
                <div style="font-size: 11px; color: #64748b;">${escapeHtml(r.aanvragerEmail || '')}</div>
            </td>
            <td style="padding: 10px 12px; color: #334155; vertical-align: top;">${escapeHtml(r.school || '-')}</td>
            <td style="padding: 10px 12px; vertical-align: top;">${perTekst}</td>
            <td style="padding: 10px 12px; vertical-align: top;">
                ${statusBadge}
                ${checklistTekst}
                ${toelichtingTekst}
            </td>
        </tr>`;
    }).join('');

    const printHtml = `
    <!DOCTYPE html>
    <html lang="nl">
    <head>
        <meta charset="utf-8">
        <title>Verwonderlab Reserveringen Overzicht (PDF)</title>
        <style>
            @page { size: A4 landscape; margin: 10mm 12mm; }
            body { font-family: 'Ubuntu', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; color: #1e293b; margin: 0; padding: 20px; background: white; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            .header-table { width: 100%; border-collapse: collapse; margin-bottom: 18px; border-bottom: 3px solid #8CC63F; padding-bottom: 12px; }
            .logo-img { height: 46px; width: auto; object-fit: contain; }
            h1 { font-size: 22px; color: #432918; margin: 0 0 4px 0; }
            .subtitle { font-size: 13px; color: #64748b; margin: 0; }
            .meta-box { font-size: 12px; color: #475569; text-align: right; }
            .data-table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 12px; }
            .data-table th { background: #8CC63F; color: white; text-align: left; padding: 9px 12px; font-weight: bold; border-top: 1px solid #76ab33; }
            .summary-bar { margin-top: 20px; padding: 12px 15px; background: #f1f5f9; border-radius: 8px; display: flex; justify-content: space-between; font-size: 12px; font-weight: bold; color: #334155; }
            @media print {
                body { padding: 0; }
                .no-print { display: none !important; }
            }
        </style>
    </head>
    <body>
        <div class="no-print" style="margin-bottom: 18px; padding: 12px 16px; background: #fef9c3; border: 1px solid #fde047; border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
            <span>💡 <strong>PDF Opslaan:</strong> Kies in het printvenster bij <em>Bestemming / Destination</em> voor <strong>"Opslaan als PDF"</strong>.</span>
            <button onclick="window.print()" style="background: #8CC63F; color: white; border: none; padding: 8px 18px; border-radius: 6px; font-weight: bold; cursor: pointer;">Direct Printen / Opslaan</button>
        </div>

        <table class="header-table">
            <tr>
                <td style="vertical-align: middle;">
                    <h1>Overzicht Verwonderlab Reserveringen</h1>
                    <p class="subtitle">Stichting Wonderwijs &bull; ${filterSubtitel}</p>
                </td>
                <td class="meta-box" style="vertical-align: middle;">
                    <img src="Verwonderlab.jpg" class="logo-img" alt="Verwonderlab Logo"><br>
                    <span>Gegenereerd op: ${datumNu}</span>
                </td>
            </tr>
        </table>

        <table class="data-table">
            <thead>
                <tr>
                    <th style="width: 22%;">Lesmateriaal</th>
                    <th style="width: 25%;">Leerkracht & E-mail</th>
                    <th style="width: 20%;">School / Locatie</th>
                    <th style="width: 18%;">Periode</th>
                    <th style="width: 15%;">Status / Voortgang</th>
                </tr>
            </thead>
            <tbody>
                ${rowsHtml}
            </tbody>
        </table>

        <div class="summary-bar">
            <span>Totaal weergegeven: ${list.length} reservering(en)</span>
            <span>Verwonderlab Dashboard &bull; verwonderlab@wonderwijs.nl</span>
        </div>

        <script>
            window.onload = function() {
                setTimeout(function() {
                    window.print();
                }, 400);
            };
        </script>
    </body>
    </html>`;

    const printWin = window.open('', '_blank');
    if (printWin) {
        printWin.document.open();
        printWin.document.write(printHtml);
        printWin.document.close();
    } else {
        alert("⚠️ Sta pop-ups toe in je browser om het PDF overzicht te openen.");
    }
};

window.printReserveringsKaartjes = function(enkeleId = null, evt = null) {
    if (evt) evt.stopPropagation();

    let list = [];
    if (enkeleId !== null && enkeleId !== undefined) {
        const match = (reserveringen || []).find(r => String(r.id) === String(enkeleId));
        if (match) list = [match];
    } else {
        list = window._laatstGefilterdeReserveringen || reserveringen || [];
    }

    if (!list || list.length === 0) {
        alert("Geen reserveringen om kaartjes van te maken.");
        return;
    }

    const logoUrl = new URL('verwonderlab-icoon.png', window.location.href).href;

    const kaartjesHtml = list.map(r => {
        const per = (typeof window.vindPeriode === 'function')
            ? window.vindPeriode(r)
            : (periodes || []).find(p => String(p.id) === String(r.periodeId));

        const periodeNaam = (per && per.naam)
            ? per.naam
            : (r.periode || r.periodeNaam || (r.periodeId ? `Periode ${r.periodeId}` : 'Onbekende periode'));

        const termijnTekst = (per && per.start && per.eind && typeof window.formatteerDatumNL === 'function')
            ? `${window.formatteerDatumNL(per.start)} t/m ${window.formatteerDatumNL(per.eind)}`
            : 'Termijn niet opgegeven';

        const leerkrachtNaam = r.leerkracht || 'Onbekende leerkracht';
        const leerkrachtEmail = r.aanvragerEmail || '';
        const schoolNaam = r.school || 'Locatie onbekend';
        const kistNaam = r.kist || 'Onbekend materiaal';
        const statusTekst = r.status || 'In afwachting';
        const statusBg = statusTekst === 'Geaccepteerd' ? '#dcfce7' : (statusTekst === 'Afgewezen' ? '#fee2e2' : '#fef3c7');
        const statusColor = statusTekst === 'Geaccepteerd' ? '#15803d' : (statusTekst === 'Afgewezen' ? '#b91c1c' : '#92400e');

        const opmTekst = (r.opmerking || r.toelichting || '').trim();
        const opmHtml = (opmTekst && opmTekst !== '-')
            ? `<div class="kaartje-opm"><strong>💬 Opmerking:</strong> ${escapeHtml(opmTekst)}</div>`
            : '';

        return `
        <div class="kaartje">
            <img src="${escapeHtml(logoUrl)}" class="kaartje-logo-watermark" alt="Verwonderlab">
            <div class="kaartje-inner">
                <div class="kaartje-top-row">
                    <span class="kaartje-brand-pill">VERWONDERLAB • LEENKAARTJE</span>
                    <span class="kaartje-status-pill" style="background: ${statusBg}; color: ${statusColor};">${escapeHtml(statusTekst)}</span>
                </div>

                <div class="kaartje-materiaal-box">
                    <div class="kaartje-label">Geleend materiaal</div>
                    <div class="kaartje-materiaal-naam">📦 ${escapeHtml(kistNaam)}</div>
                </div>

                <div class="kaartje-meta-grid">
                    <div class="kaartje-meta-item">
                        <div class="kaartje-label">Voor wie</div>
                        <div class="kaartje-val-strong">👤 ${escapeHtml(leerkrachtNaam)}</div>
                        ${leerkrachtEmail ? `<div class="kaartje-val-sub">${escapeHtml(leerkrachtEmail)}</div>` : ''}
                        <div class="kaartje-val-school">🏫 ${escapeHtml(schoolNaam)}</div>
                    </div>
                </div>

                ${opmHtml}
            </div>

            <div class="kaartje-periode-box">
                <div class="kaartje-label">Uitleenperiode &amp; Termijn</div>
                <div class="kaartje-periode-naam">📅 ${escapeHtml(periodeNaam)}</div>
                <div class="kaartje-termijn">🗓️ ${escapeHtml(termijnTekst)}</div>
            </div>
        </div>`;
    });

    // Verdeel de kaartjes in pagina's van exact 4 kaartjes per A4 (2x2 grid)
    const paginasHtml = [];
    for (let i = 0; i < kaartjesHtml.length; i += 4) {
        const groep = kaartjesHtml.slice(i, i + 4).join('');
        paginasHtml.push(`<div class="kaartjes-pagina">${groep}</div>`);
    }

    const printHtml = `
    <!DOCTYPE html>
    <html lang="nl">
    <head>
        <meta charset="utf-8">
        <title>Verwonderlab Printkaartjes Reserveringen</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@400;500;700&display=swap" rel="stylesheet">
        <style>
            @page { size: A4 portrait; margin: 10mm; }
            * { box-sizing: border-box; }
            body {
                font-family: 'Ubuntu', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
                color: #1e293b;
                margin: 0;
                padding: 18px;
                background: #f8fafc;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }
            .no-print {
                max-width: 190mm;
                margin: 0 auto 18px auto;
                padding: 12px 16px;
                background: #f0fdf4;
                border: 1.5px solid #8CC63F;
                border-radius: 10px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 12px;
                font-size: 13px;
            }
            .kaartjes-pagina {
                width: 190mm;
                height: 272mm;
                margin: 0 auto 20px auto;
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                grid-template-rows: repeat(2, 1fr);
                gap: 8mm;
                page-break-after: always;
                break-after: page;
            }
            .kaartjes-pagina:last-child {
                page-break-after: auto;
                break-after: auto;
                margin-bottom: 0;
            }
            .kaartje {
                position: relative;
                overflow: hidden;
                background: #ffffff;
                border: 1.5px solid #cbd5e1;
                border-left: 6px solid #8CC63F;
                border-radius: 14px;
                padding: 18px 20px 16px 20px;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                height: 100%;
                break-inside: avoid;
                page-break-inside: avoid;
            }
            .kaartje-logo-watermark {
                position: absolute;
                top: -28px;
                right: -120px;
                width: 270px;
                height: 270px;
                object-fit: contain;
                filter: grayscale(100%) contrast(1.05);
                opacity: 0.14;
                pointer-events: none;
                user-select: none;
                z-index: 0;
            }
            .kaartje-inner {
                position: relative;
                z-index: 1;
            }
            .kaartje-top-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                margin-bottom: 10px;
                padding-right: 46px;
            }
            .kaartje-brand-pill {
                font-size: 9.5px;
                font-weight: 700;
                letter-spacing: 0.5px;
                white-space: nowrap;
                color: #4d7c0f;
                background: #f0fdf4;
                border: 1px solid #bbf7d0;
                padding: 3px 8px;
                border-radius: 9999px;
            }
            .kaartje-status-pill {
                font-size: 9.5px;
                font-weight: 700;
                padding: 3px 8px;
                border-radius: 9999px;
            }
            .kaartje-label {
                font-size: 9.5px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                color: #64748b;
                margin-bottom: 2px;
            }
            .kaartje-materiaal-box {
                margin-bottom: 11px;
                padding-bottom: 9px;
                border-bottom: 1px dashed #cbd5e1;
                padding-right: 44px;
            }
            .kaartje-materiaal-naam {
                font-size: 18.5px;
                font-weight: 700;
                color: #0f172a;
                line-height: 1.25;
            }
            .kaartje-meta-grid {
                display: flex;
                flex-direction: column;
                gap: 8px;
            }
            .kaartje-val-strong {
                font-size: 18px;
                font-weight: 700;
                color: #0f172a;
                line-height: 1.25;
            }
            .kaartje-val-sub {
                font-size: 12px;
                color: #64748b;
                margin-top: 2px;
                word-break: break-all;
            }
            .kaartje-val-school {
                font-size: 15.5px;
                font-weight: 700;
                color: #1e293b;
                margin-top: 5px;
            }
            .kaartje-periode-box {
                position: relative;
                z-index: 1;
                margin-top: 12px;
                background: #f8fafc;
                border: 1px solid #e2e8f0;
                border-radius: 10px;
                padding: 9px 12px;
            }
            .kaartje-periode-naam {
                font-size: 13px;
                font-weight: 700;
                color: #1e293b;
            }
            .kaartje-termijn {
                font-size: 12.5px;
                font-weight: 700;
                color: #4d7c0f;
                margin-top: 2px;
            }
            .kaartje-opm {
                margin-top: 8px;
                font-size: 10.5px;
                color: #78350f;
                background: #fffbeb;
                border: 1px solid #fde68a;
                border-radius: 7px;
                padding: 5px 8px;
                line-height: 1.35;
            }
            .kaartje-footer {
                position: relative;
                z-index: 1;
                margin-top: 11px;
                padding-top: 8px;
                border-top: 1px solid #e2e8f0;
                display: flex;
                justify-content: space-between;
                font-size: 10.5px;
                font-weight: 600;
                color: #475569;
            }
            @media print {
                body {
                    padding: 0;
                    background: #ffffff;
                }
                .no-print {
                    display: none !important;
                }
            }
        </style>
    </head>
    <body>
        <div class="no-print">
            <span>🏷️ <strong>Printkaartjes (${list.length}):</strong> 4 kaartjes per A4-vel. Knip of plak deze kaartjes direct op de leskisten, of kies <em>Opslaan als PDF</em>.</span>
            <button onclick="window.print()" style="background: #8CC63F; color: white; border: none; padding: 8px 18px; border-radius: 8px; font-family: inherit; font-weight: 700; cursor: pointer; white-space: nowrap;">🖨️ Printen / Opslaan</button>
        </div>
        ${paginasHtml.join('')}
        <script>
            window.onload = function() {
                setTimeout(function() {
                    window.print();
                }, 450);
            };
        </script>
    </body>
    </html>`;

    const printWin = window.open('', '_blank');
    if (printWin) {
        printWin.document.open();
        printWin.document.write(printHtml);
        printWin.document.close();
    } else {
        alert("⚠️ Sta pop-ups toe in je browser om de printkaartjes te openen.");
    }
};

// ==========================================
// STATISTIEKEN & INZICHTEN LOGBOEK
// ==========================================
window.renderStatistiekenTab = function() {
    const kpiGrid = document.getElementById('statsKpiGrid');
    const inkoopAdviesBox = document.getElementById('statsInkoopAdviesBox');
    const topKistenLijst = document.getElementById('statsTopKistenLijst');
    const topScholenLijst = document.getElementById('statsTopScholenLijst');
    const topDocentenLijst = document.getElementById('statsTopDocentenLijst');

    if (!kpiGrid || !reserveringen) return;

    const totaal = reserveringen.length;
    const geaccepteerd = reserveringen.filter(r => r.status === 'Geaccepteerd').length;

    // Reserveringen per lesmateriaal
    const kistCounts = {};
    reserveringen.forEach(r => {
        if (!r.kist) return;
        kistCounts[r.kist] = (kistCounts[r.kist] || 0) + 1;
    });
    const sortedKisten = Object.entries(kistCounts).sort((a,b) => b[1] - a[1]);
    const populairsteKist = sortedKisten.length > 0 ? sortedKisten[0][0] : "Geen";
    const populairsteKistAantal = sortedKisten.length > 0 ? sortedKisten[0][1] : 0;

    // Reserveringen per school
    const schoolCounts = {};
    reserveringen.forEach(r => {
        const sch = r.school || "Onbekende school";
        schoolCounts[sch] = (schoolCounts[sch] || 0) + 1;
    });
    const sortedScholen = Object.entries(schoolCounts).sort((a,b) => b[1] - a[1]);
    const topSchool = sortedScholen.length > 0 ? sortedScholen[0][0] : "Geen";
    const topSchoolAantal = sortedScholen.length > 0 ? sortedScholen[0][1] : 0;

    // Reserveringen per leerkracht
    const docentCounts = {};
    reserveringen.forEach(r => {
        const naam = r.leerkracht || "Onbekend";
        const email = r.aanvragerEmail || "";
        const key = `${naam}###${email}`;
        docentCounts[key] = (docentCounts[key] || 0) + 1;
    });
    const sortedDocenten = Object.entries(docentCounts).sort((a,b) => b[1] - a[1]);
    const uniekeDocentenAantal = Object.keys(docentCounts).length;

    // 1. KPI Kaarten
    kpiGrid.innerHTML = `
        <div style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px rgba(0,0,0,0.02); display: flex; align-items: center; gap: 15px;">
            <div style="width: 50px; height: 50px; border-radius: 12px; background: rgba(140, 198, 63, 0.15); display: flex; align-items: center; justify-content: center; font-size: 24px;">📦</div>
            <div>
                <span style="font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase;">Totaal Reserveringen</span>
                <div style="font-size: 26px; font-weight: 800; color: #0f172a; line-height: 1.1;">${totaal}</div>
                <span style="font-size: 11px; color: #16a34a; font-weight: 600;">${geaccepteerd} goedgekeurd</span>
            </div>
        </div>

        <div style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px rgba(0,0,0,0.02); display: flex; align-items: center; gap: 15px;">
            <div style="width: 50px; height: 50px; border-radius: 12px; background: rgba(245, 158, 11, 0.15); display: flex; align-items: center; justify-content: center; font-size: 24px;">⭐</div>
            <div>
                <span style="font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase;">Meest Populair</span>
                <div style="font-size: 15px; font-weight: 800; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 170px;" title="${populairsteKist}">${populairsteKist}</div>
                <span style="font-size: 11px; color: #d97706; font-weight: 600;">${populairsteKistAantal}x aangevraagd</span>
            </div>
        </div>

        <div style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px rgba(0,0,0,0.02); display: flex; align-items: center; gap: 15px;">
            <div style="width: 50px; height: 50px; border-radius: 12px; background: rgba(59, 130, 246, 0.15); display: flex; align-items: center; justify-content: center; font-size: 24px;">🏫</div>
            <div>
                <span style="font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase;">Actiefste School</span>
                <div style="font-size: 15px; font-weight: 800; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 170px;" title="${topSchool}">${topSchool}</div>
                <span style="font-size: 11px; color: #2563eb; font-weight: 600;">${topSchoolAantal} reservering${topSchoolAantal > 1 ? 'en' : ''}</span>
            </div>
        </div>

        <div style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px rgba(0,0,0,0.02); display: flex; align-items: center; gap: 15px;">
            <div style="width: 50px; height: 50px; border-radius: 12px; background: rgba(168, 85, 247, 0.15); display: flex; align-items: center; justify-content: center; font-size: 24px;">👩‍🏫</div>
            <div>
                <span style="font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase;">Actieve Docenten</span>
                <div style="font-size: 26px; font-weight: 800; color: #0f172a; line-height: 1.1;">${uniekeDocentenAantal}</div>
                <span style="font-size: 11px; color: #9333ea; font-weight: 600;">Unieke aanvragers</span>
            </div>
        </div>
    `;

    // 2. Slim Inkoop- & Capaciteitsadvies
    let adviesItems = [];
    if (sortedKisten.length > 0) {
        sortedKisten.slice(0, 3).forEach(([naam, aantal]) => {
            if (aantal >= 2) {
                adviesItems.push(`<li>🔥 <strong>${naam}</strong> is al <strong>${aantal} keer</strong> aangevraagd. <em>Inkoopadvies:</em> Overweeg een extra exemplaar/groepsset aan te schaffen voor Stichting Wonderwijs zodat scholen sneller aan de beurt zijn.</li>`);
            }
        });
    }

    const ongebruikteKisten = leskisten.filter(k => !kistCounts[k.naam]);
    if (ongebruikteKisten.length > 0) {
        adviesItems.push(`<li>🌱 Er zijn momenteel <strong>${ongebruikteKisten.length} leskisten</strong> nog niet gereserveerd (zoals <em>${ongebruikteKisten.slice(0, 2).map(k=>k.naam).join(', ')}</em>). Tip: Breng deze extra onder de aandacht bij de scholen via een inspiratie-lesidee!</li>`);
    }

    if (adviesItems.length === 0) {
        adviesItems.push(`<li>Zodra er reserveringen binnenkomen, analyseert het systeem automatisch de bezettingsgraad en ontvang je hier concrete inkoopadviezen.</li>`);
    }

    inkoopAdviesBox.innerHTML = `
        <div style="display: flex; align-items: flex-start; gap: 15px;">
            <div style="font-size: 30px;">💡</div>
            <div>
                <h3 style="margin: 0 0 8px 0; font-size: 16px; color: #1e293b;">Slim Inkoop- & Capaciteitsadvies</h3>
                <ul style="margin: 0; padding-left: 20px; font-size: 14px; color: #334155; line-height: 1.6;">
                    ${adviesItems.join('')}
                </ul>
            </div>
        </div>
    `;

    // 3. VISUELE GRAFIEKEN & DIAGRAMMEN (Chart.js)
    if (typeof Chart !== 'undefined') {
        window._chartInstances = window._chartInstances || {};
        ['materialen', 'scholen', 'periodes', 'status'].forEach(k => {
            if (window._chartInstances[k]) {
                try { window._chartInstances[k].destroy(); } catch(e){}
                window._chartInstances[k] = null;
            }
        });

        // Grafiek 1: Populairste Materialen (Horizontal Bar Chart)
        const canvasMat = document.getElementById('chartMaterialen');
        if (canvasMat) {
            const topKistenSlice = sortedKisten.slice(0, 6);
            const matLabels = topKistenSlice.map(x => x[0].length > 22 ? x[0].substring(0, 20) + '...' : x[0]);
            const matCounts = topKistenSlice.map(x => x[1]);

            window._chartInstances.materialen = new Chart(canvasMat.getContext('2d'), {
                type: 'bar',
                data: {
                    labels: matLabels.length > 0 ? matLabels : ['Nog geen data'],
                    datasets: [{
                        label: 'Aantal aanvragen',
                        data: matCounts.length > 0 ? matCounts : [0],
                        backgroundColor: 'rgba(140, 198, 63, 0.85)',
                        hoverBackgroundColor: '#8CC63F',
                        borderRadius: 8,
                        borderSkipped: false
                    }]
                },
                options: {
                    indexAxis: 'y',
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: '#0f172a',
                            padding: 10,
                            cornerRadius: 8
                        }
                    },
                    scales: {
                        x: {
                            beginAtZero: true,
                            ticks: { precision: 0, font: { family: 'Ubuntu', size: 11 } },
                            grid: { color: 'rgba(226, 232, 240, 0.6)' }
                        },
                        y: {
                            ticks: { font: { family: 'Ubuntu', weight: '600', size: 12 } },
                            grid: { display: false }
                        }
                    }
                }
            });
        }

        // Grafiek 2: Verdeling per School (Doughnut Chart)
        const canvasScholen = document.getElementById('chartScholen');
        if (canvasScholen) {
            const schoolLabels = sortedScholen.slice(0, 6).map(x => x[0]);
            const schoolData = sortedScholen.slice(0, 6).map(x => x[1]);
            const palette = ['#8CC63F', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6', '#10b981', '#64748b'];

            window._chartInstances.scholen = new Chart(canvasScholen.getContext('2d'), {
                type: 'doughnut',
                data: {
                    labels: schoolLabels.length > 0 ? schoolLabels : ['Nog geen scholen'],
                    datasets: [{
                        data: schoolData.length > 0 ? schoolData : [1],
                        backgroundColor: schoolData.length > 0 ? palette.slice(0, schoolLabels.length) : ['#e2e8f0'],
                        borderWidth: 2,
                        borderColor: '#ffffff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                boxWidth: 12,
                                padding: 12,
                                font: { family: 'Ubuntu', size: 11, weight: '600' }
                            }
                        }
                    },
                    cutout: '62%'
                }
            });
        }

        // Grafiek 3: Aanvraagtrend per Periode (Bar Chart)
        const canvasPeriodes = document.getElementById('chartPeriodes');
        if (canvasPeriodes) {
            const pLabels = (periodes || []).map(p => p.naam);
            const pCounts = (periodes || []).map(p => reserveringen.filter(r => r.periodeId == p.id).length);

            window._chartInstances.periodes = new Chart(canvasPeriodes.getContext('2d'), {
                type: 'bar',
                data: {
                    labels: pLabels.length > 0 ? pLabels : ['Periode 1'],
                    datasets: [{
                        label: 'Reserveringen',
                        data: pCounts.length > 0 ? pCounts : [0],
                        backgroundColor: 'rgba(59, 130, 246, 0.85)',
                        hoverBackgroundColor: '#2563eb',
                        borderRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: { precision: 0, font: { family: 'Ubuntu', size: 11 } },
                            grid: { color: 'rgba(226, 232, 240, 0.6)' }
                        },
                        x: {
                            ticks: { font: { family: 'Ubuntu', weight: '600', size: 11 } },
                            grid: { display: false }
                        }
                    }
                }
            });
        }

        // Grafiek 4: Statusverdeling (Doughnut Chart)
        const canvasStatus = document.getElementById('chartStatus');
        if (canvasStatus) {
            const inBehandeling = reserveringen.filter(r => r.status === 'In behandeling' || !r.status).length;
            const afgewezen = reserveringen.filter(r => r.status === 'Afgewezen').length;

            window._chartInstances.status = new Chart(canvasStatus.getContext('2d'), {
                type: 'doughnut',
                data: {
                    labels: ['Geaccepteerd', 'In behandeling', 'Afgewezen'],
                    datasets: [{
                        data: totaal > 0 ? [geaccepteerd, inBehandeling, afgewezen] : [0, 0, 0],
                        backgroundColor: ['#8CC63F', '#f59e0b', '#ef4444'],
                        borderWidth: 2,
                        borderColor: '#ffffff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                boxWidth: 12,
                                padding: 12,
                                font: { family: 'Ubuntu', size: 11, weight: '600' }
                            }
                        }
                    },
                    cutout: '62%'
                }
            });
        }
    }

    // 4. Ranglijst Scholen
    if (topScholenLijst) {
        if (sortedScholen.length === 0) {
            topScholenLijst.innerHTML = `<p style="color: #888; font-size: 13px;">Nog geen locaties geregistreerd.</p>`;
        } else {
            const medailles = ['🥇', '🥈', '🥉'];
            topScholenLijst.innerHTML = sortedScholen.slice(0, 5).map(([schoolNaam, count], i) => `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: #f8fafc; border-radius: 10px; margin-bottom: 8px; border: 1px solid #e2e8f0;">
                    <div style="display: flex; align-items: center; gap: 8px; overflow: hidden;">
                        <span style="font-size: 16px;">${medailles[i] || '🏫'}</span>
                        <strong style="font-size: 13px; color: #1e293b; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">${escapeHtml(schoolNaam)}</strong>
                    </div>
                    <span style="background: rgba(140, 198, 63, 0.15); color: #4d7c0f; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; flex-shrink: 0;">${count}x</span>
                </div>
            `).join('');
        }
    }

    // 5. Top Aanvragers (Leerkrachten)
    if (topDocentenLijst) {
        if (sortedDocenten.length === 0) {
            topDocentenLijst.innerHTML = `<p style="color: #888; font-size: 13px;">Nog geen leerkrachten geregistreerd.</p>`;
        } else {
            topDocentenLijst.innerHTML = sortedDocenten.slice(0, 5).map(([key, count], i) => {
                const [naam, email] = key.split('###');
                return `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: #f8fafc; border-radius: 10px; margin-bottom: 8px; border: 1px solid #e2e8f0;">
                    <div style="overflow: hidden;">
                        <strong style="font-size: 13px; color: #1e293b; display: block; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">${escapeHtml(naam)}</strong>
                        <span style="font-size: 11px; color: #64748b;">${escapeHtml(email || 'Geen email')}</span>
                    </div>
                    <span style="background: rgba(59, 130, 246, 0.12); color: #1d4ed8; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; flex-shrink: 0;">${count}x</span>
                </div>`;
            }).join('');
        }
    }

    // 6. Volledig Logboek
    window.renderStatsLogboekTabel(reserveringen);
};

window.renderStatsLogboekTabel = function(items) {
    const logboekBody = document.getElementById('statsLogboekBody');
    if (!logboekBody) return;

    if (!items || items.length === 0) {
        logboekBody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 25px; color: #888;">Geen gegevens gevonden in het logboek.</td></tr>`;
        return;
    }

    const gesorteerd = [...items].sort((a,b) => b.id - a.id);

    logboekBody.innerHTML = gesorteerd.map((r, idx) => {
        const per = periodes.find(p => p.id == r.periodeId);
        const datumTekst = new Date(r.id).toLocaleDateString('nl-NL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        let statusKleur = r.status === "Geaccepteerd" ? "#8CC63F" : (r.status === "Afgewezen" ? "#ef4444" : "#f59e0b");

        return `
        <tr style="border-bottom: 1px solid #e2e8f0; background: ${idx % 2 === 0 ? '#ffffff' : '#f8fafc'};">
            <td style="padding: 10px 12px; font-family: monospace; font-size: 12px; color: #64748b;">${datumTekst}</td>
            <td style="padding: 10px 12px; font-weight: bold; color: #0f172a;">${escapeHtml(r.kist)}</td>
            <td style="padding: 10px 12px;">
                <div style="font-weight: 600; color: #1e293b;">${escapeHtml(r.leerkracht || 'Onbekend')}</div>
                <div style="font-size: 11px; color: #64748b;">${escapeHtml(r.aanvragerEmail || '')}</div>
                ${(r.opmerking || r.toelichting) ? `<div style="font-size: 11px; color: #78350f; background: #fef3c7; border: 1px solid #fde68a; padding: 2px 7px; border-radius: 4px; margin-top: 3px; display: inline-block;">💬 <em>"${escapeHtml(r.opmerking || r.toelichting)}"</em></div>` : ''}
            </td>
            <td style="padding: 10px 12px; color: #334155;">${escapeHtml(r.school || '-')}</td>
            <td style="padding: 10px 12px;">${escapeHtml(per ? per.naam : 'Onbekend')}</td>
            <td style="padding: 10px 12px;">
                <span style="background: ${statusKleur}; color: white; padding: 3px 8px; border-radius: 12px; font-size: 11px; font-weight: bold;">${escapeHtml(r.status)}</span>
            </td>
        </tr>`;
    }).join('');
};

window.filterStatsLog = function() {
    const input = document.getElementById('statsLogZoek');
    if (!input) return;
    const term = input.value.toLowerCase().trim();
    if (!term) {
        window.renderStatsLogboekTabel(reserveringen);
        return;
    }
    const gefilterd = reserveringen.filter(r => {
        return (r.kist && r.kist.toLowerCase().includes(term)) ||
               (r.leerkracht && r.leerkracht.toLowerCase().includes(term)) ||
               (r.aanvragerEmail && r.aanvragerEmail.toLowerCase().includes(term)) ||
               (r.school && r.school.toLowerCase().includes(term)) ||
               ((r.opmerking || r.toelichting) && (r.opmerking || r.toelichting).toLowerCase().includes(term));
    });
    window.renderStatsLogboekTabel(gefilterd);
};

window.printStatistiekenRapport = function() {
    window.downloadReserveringenPDF();
};

window.openLeskistInfo = function(id) {
    const kist = leskisten.find(k => k.id == id);
    if(!kist) return;
    
    document.getElementById('modalTitle').innerText = kist.naam || "";
    document.getElementById('modalBeschrijving').innerText = kist.beschrijving || "";
    document.getElementById('modalDoelgroep').innerText = kist.doelgroep || "";
    document.getElementById('modalKerndoelen').innerText = kist.kerndoelen || "";
    document.getElementById('modalInhoud').innerText = kist.inhoud || "";
    
    const pdfContainer = document.getElementById('modalPdfContainer');
    if (pdfContainer) {
        if (kist.pdfs && Array.isArray(kist.pdfs) && kist.pdfs.length > 0) {
            let pdfHtml = `
                <div class="pdf-dropdown-wrapper">
                    <button type="button" class="pdf-dropdown-btn" onclick="window.toggleLeskaartenDropdown(this, event)" aria-expanded="false">
                        <span class="pdf-dropdown-label">
                            <span class="pdf-dropdown-icon">📄</span>
                            <span class="pdf-dropdown-title">Leskaarten &amp; Bijlagen (${kist.pdfs.length})</span>
                        </span>
                        <span class="pdf-dropdown-arrow">▼</span>
                    </button>
                    <div class="pdf-dropdown-menu" style="display: none;">
            `;
            kist.pdfs.forEach((pdf, pIdx) => {
                pdfHtml += `
                    <div class="pdf-dropdown-item">
                        <div class="pdf-item-info">
                            <span class="pdf-item-file-icon">📄</span>
                            <div class="pdf-item-text">
                                <span class="pdf-item-title" title="${escapeHtml(pdf.naam)}">${escapeHtml(pdf.naam)}</span>
                                <span class="pdf-item-size">${escapeHtml(pdf.grootte || 'PDF Document')}</span>
                            </div>
                        </div>
                        <button type="button" onclick="window.viewOrDownloadPdf('${pdf.fileId || ''}', ${pIdx}, '${kist.id}')" class="btn-pdf-download" title="Bekijk of download ${escapeHtml(pdf.naam)}">
                            <span>Bekijk</span> ↗
                        </button>
                    </div>
                `;
            });
            pdfHtml += `
                    </div>
                </div>
            `;
            pdfContainer.innerHTML = pdfHtml;
            pdfContainer.style.display = 'block';
        } else {
            pdfContainer.innerHTML = '';
            pdfContainer.style.display = 'none';
        }
    }

    // Externe link weergave (SharePoint, website, OneDrive)
    const extLinkContainer = document.getElementById('modalExterneLinkContainer');
    if (extLinkContainer) {
        if (kist.externeLink && kist.externeLink.trim() !== '') {
            const url = kist.externeLink.trim();
            const titel = kist.externeLinkTitel && kist.externeLinkTitel.trim() !== '' ? kist.externeLinkTitel.trim() : 'Externe map / website openen';
            const isSharepoint = url.toLowerCase().includes('sharepoint') || url.toLowerCase().includes('onedrive');
            const icon = isSharepoint ? '📁' : '🔗';
            const label = isSharepoint ? 'SharePoint Documenten' : 'Externe Bron';
            
            extLinkContainer.innerHTML = `
                <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="material-ext-link-card">
                    <span class="ext-link-icon">${icon}</span>
                    <div class="ext-link-text">
                        <span class="ext-link-badge">${label}</span>
                        <strong class="ext-link-title">${escapeHtml(titel)}</strong>
                    </div>
                    <span class="ext-link-arrow">↗</span>
                </a>
            `;
            extLinkContainer.style.display = 'block';
        } else {
            extLinkContainer.innerHTML = '';
            extLinkContainer.style.display = 'none';
        }
    }

    const videoContainer = document.getElementById('modalVideoContainer');
    const videoIframe = document.getElementById('modalVideo');
    if (kist.videoUrl && kist.videoUrl.trim() !== "") {
        let veiligeUrl = kist.videoUrl.trim();
        const match = veiligeUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))((\w|-){11})/);
        if (match && match[1]) veiligeUrl = `https://www.youtube-nocookie.com/embed/${match[1]}?rel=0`;
        if (videoIframe) videoIframe.src = veiligeUrl;
        if (videoContainer) videoContainer.style.display = "block";
    } else {
        if (videoIframe) videoIframe.src = "";
        if (videoContainer) videoContainer.style.display = "none";
    }

    // Praktijk- & sfeerfoto's galerij onder het filmpje
    const galerijContainer = document.getElementById('modalGalerijContainer');
    if (galerijContainer) {
        if (kist.galerij && Array.isArray(kist.galerij) && kist.galerij.length > 0) {
            let galHtml = `
                <div class="modal-galerij-box">
                    <div class="modal-galerij-header">
                        <span class="modal-galerij-title">
                            <span>📸</span> In de praktijk (${kist.galerij.length} ${kist.galerij.length === 1 ? 'foto' : 'foto\'s'})
                        </span>
                        <span class="modal-galerij-hint">Klik voor vergroting</span>
                    </div>
                    <div class="galerij-grid">
            `;
            kist.galerij.forEach((imgSrc, gIdx) => {
                const escapedSrc = escapeHtml(imgSrc);
                const escapedCap = escapeHtml(`${kist.naam || 'Materiaal'} - Foto ${gIdx + 1}`);
                galHtml += `
                    <div class="galerij-thumbnail-wrapper" onclick="window.openImageLightbox('${escapedSrc}', '${escapedCap}')">
                        <img src="${escapedSrc}" alt="${escapedCap}" loading="lazy">
                    </div>
                `;
            });
            galHtml += `
                    </div>
                </div>
            `;
            galerijContainer.innerHTML = galHtml;
            galerijContainer.style.display = 'block';
        } else {
            galerijContainer.innerHTML = '';
            galerijContainer.style.display = 'none';
        }
    }

    // NIEUW: Gekoppelde lesideeën tonen in de pop-up ter inspiratie
    const gekoppeldeIdeeenLijst = document.getElementById('gekoppeldeIdeeenLijst');
    const modalGekoppeldeIdeeen = document.getElementById('modalGekoppeldeIdeeen');
    if (gekoppeldeIdeeenLijst && modalGekoppeldeIdeeen) {
        const zoekTerm = kist.naam.toLowerCase().replace('groepsset', '').replace('nr.', '').trim();
        const relevanteIdeeen = lesideeen.filter(idee => 
            idee.titel.toLowerCase().includes(zoekTerm) || 
            (idee.beschrijving && idee.beschrijving.toLowerCase().includes(zoekTerm))
        ).slice(0, 3);

        if (relevanteIdeeen.length > 0) {
            gekoppeldeIdeeenLijst.innerHTML = relevanteIdeeen.map(idee => `
                <div style="background: #f1f5f9; padding: 10px 15px; border-radius: 8px; border-left: 3px solid #8CC63F; margin-bottom: 8px;">
                    <strong style="font-size: 13px; color: #1e293b;">${idee.titel}</strong>
                    <p style="font-size: 12px; color: #64748b; margin: 5px 0 0 0;">${idee.beschrijving}</p>
                    ${idee.link ? `<a href="${idee.link}" target="_blank" style="font-size: 11px; color: #3b82f6; text-decoration: none; display: inline-block; margin-top: 5px;">🔗 Bekijk idee →</a>` : ''}
                </div>
            `).join('');
            modalGekoppeldeIdeeen.style.display = 'block';
        } else {
            // Als er geen automatische match is, tonen we een standaard inspiratie-melding of verbergen we het
            modalGekoppeldeIdeeen.style.display = 'none';
        }
    }

    if(document.getElementById('geselecteerdeKistId')) document.getElementById('geselecteerdeKistId').value = kist.id;
    if(document.getElementById('geselecteerdeKistNaam')) document.getElementById('geselecteerdeKistNaam').value = kist.naam;
    if(document.getElementById('reserveOpmerking')) document.getElementById('reserveOpmerking').value = '';
    
    const schoolSelect = document.getElementById('schoolSelect');
    if (schoolSelect) {
        const opgeslagenStandaardSchool = localStorage.getItem('ww_standaard_school') || "";
        schoolSelect.innerHTML = '<option value="" disabled>-- Kies een locatie --</option>';
        scholen.forEach(s => {
            let isSelected = (s.naam === opgeslagenStandaardSchool) ? 'selected' : '';
            schoolSelect.innerHTML += `<option value="${s.naam}" ${isSelected}>${s.naam}</option>`;
        });
    }
    
    const select = document.getElementById('periodeSelect');
    const submitBtn = document.getElementById('reserveSubmitBtn');
    const statusMeldingEl = document.getElementById('periodeStatusMelding');
    const vandaag = new Date(); vandaag.setHours(0, 0, 0, 0);
    
    // Gebruik altijd de officiële periodes uit het beheerderssysteem
    const periodesLijst = (typeof periodes !== 'undefined' && Array.isArray(periodes) && periodes.length > 0)
        ? [...periodes].sort((a,b) => (parseInt(a.id) || 0) - (parseInt(b.id) || 0))
        : defaultWonderwijsPeriodes;
    
    // Controleer per periode of dit materiaal al bezet is of reeds verstreken
    const periodesStatus = periodesLijst.map(p => {
        const isVerstreken = p.eind && !isNaN(new Date(p.eind).getTime()) && new Date(p.eind) < vandaag;
        const bezet = typeof window.isKistGereserveerdInPeriode === 'function' 
            ? window.isKistGereserveerdInPeriode(kist.naam, p.id, kist.id) 
            : false;
        return { periode: p, bezet: bezet, verstreken: isVerstreken };
    });

    const beschikbarePeriodes = periodesStatus.filter(x => !x.bezet && !x.verstreken);
    const bezettePeriodes = periodesStatus.filter(x => x.bezet);
    
    if (select) {
        select.innerHTML = '';
        if (beschikbarePeriodes.length === 0) {
            select.innerHTML = '<option disabled selected value="">🔒 Dit materiaal is voor alle periodes reeds gereserveerd of verstreken</option>';
            periodesStatus.forEach(item => {
                const datumTekst = (item.periode.start && item.periode.eind) ? ` (${window.formatteerDatumNL(item.periode.start)} t/m ${window.formatteerDatumNL(item.periode.eind)})` : '';
                const reden = item.verstreken ? '(Reeds verstreken)' : '(Reeds gereserveerd)';
                select.innerHTML += `<option value="${item.periode.id}" disabled style="color: #94a3b8; background: #f8fafc;">🔒 ${item.periode.naam}${datumTekst} ${reden}</option>`;
            });
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.style.opacity = "0.5";
                submitBtn.style.cursor = "not-allowed";
                submitBtn.innerHTML = '<span>🔒 Volgeboekt in alle periodes</span>';
            }
            if (statusMeldingEl) {
                statusMeldingEl.innerHTML = '<span style="color: #dc2626; font-weight: 700;">⚠️ Dit materiaal is in alle periodes al gereserveerd door collega\'s en kan momenteel niet worden aangevraagd.</span>';
                statusMeldingEl.style.display = 'block';
            }
        } else {
            select.innerHTML = '<option disabled selected value="">-- Kies een beschikbare periode --</option>';
            periodesStatus.forEach(item => {
                const datumTekst = (item.periode.start && item.periode.eind) ? ` (${window.formatteerDatumNL(item.periode.start)} t/m ${window.formatteerDatumNL(item.periode.eind)})` : '';
                if (item.verstreken) {
                    select.innerHTML += `<option value="${item.periode.id}" disabled style="color: #94a3b8; background: #f8fafc;">🔒 ${item.periode.naam}${datumTekst} (Reeds verstreken)</option>`;
                } else if (item.bezet) {
                    select.innerHTML += `<option value="${item.periode.id}" disabled style="color: #94a3b8; background: #f8fafc;">🔒 ${item.periode.naam}${datumTekst} (Al gereserveerd / Niet beschikbaar)</option>`;
                } else {
                    select.innerHTML += `<option value="${item.periode.id}">✅ ${item.periode.naam}${datumTekst}</option>`;
                }
            });
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.style.opacity = "1";
                submitBtn.style.cursor = "pointer";
                submitBtn.innerHTML = '<span>Reserveer dit materiaal direct</span><span style="font-size: 18px; margin-left: 4px;">→</span>';
            }
            if (statusMeldingEl) {
                if (bezettePeriodes.length > 0) {
                    statusMeldingEl.innerHTML = `<span style="color: #64748b; font-size: 12px;">ℹ️ Let op: ${bezettePeriodes.length} periode(s) met 🔒 zijn reeds gereserveerd door collega's. Kies een van de ${beschikbarePeriodes.length} vrije periodes.</span>`;
                    statusMeldingEl.style.display = 'block';
                } else {
                    statusMeldingEl.innerHTML = '<span style="color: #15803d; font-size: 12px; font-weight: 600;">✅ Beschikbaar in alle getoonde periodes!</span>';
                    statusMeldingEl.style.display = 'block';
                }
            }
        }

        select.onchange = function() {
            const gekozenOptie = select.options[select.selectedIndex];
            if (gekozenOptie && gekozenOptie.disabled) {
                alert("⚠️ Deze periode is al gereserveerd door een collega en kan niet worden gekozen. Selecteer alstublieft een beschikbare periode.");
                select.value = "";
            }
        };
    }
    
    const resModal = document.getElementById('infoReserveModal');
    if(resModal) resModal.style.display = 'flex';
};

window.toggleLeskaartenDropdown = function(btn, event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    if (!btn) return;
    const wrapper = btn.closest('.pdf-dropdown-wrapper');
    if (!wrapper) return;
    const menu = wrapper.querySelector('.pdf-dropdown-menu');
    if (!menu) return;

    const isOpen = menu.classList.contains('open') || menu.style.display === 'flex' || menu.style.display === 'block';
    if (isOpen) {
        menu.classList.remove('open');
        menu.style.display = 'none';
        btn.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
    } else {
        menu.classList.add('open');
        menu.style.display = 'flex';
        btn.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
    }
};

window.openImageLightbox = function(src, caption) {
    const modal = document.getElementById('imageLightboxModal');
    const img = document.getElementById('lightboxImage');
    const cap = document.getElementById('lightboxCaption');
    if (!modal || !img) return;
    img.src = src;
    if (cap) cap.innerText = caption || '';
    modal.style.display = 'flex';
};

window.closeImageLightbox = function(event) {
    if (event && event.target && event.target.id !== 'imageLightboxModal' && !event.target.classList.contains('lightbox-close')) {
        return;
    }
    const modal = document.getElementById('imageLightboxModal');
    if (modal) modal.style.display = 'none';
};

// Admin Functies (Bewerken/Verwijderen)
window.beoordeelReservering = async function(id, nieuweStatus) {
    let r = reserveringen.find(x => x.id == id);
    if (r) r.status = nieuweStatus;
    slaDataOp();
    if (window.renderBeheerdersTabellen) window.renderBeheerdersTabellen();
    if (window.updateChecklistInCloud) {
        await window.updateChecklistInCloud(id, { status: nieuweStatus });
    }
    const per = periodes.find(p => p.id == r?.periodeId);
    if (nieuweStatus === 'Geaccepteerd' && r) {
        await window.verstuurGoedkeuringsMail(r, per);
    }
};

window.verstuurGoedkeuringsMail = async function(r, per) {
    const docentEmail = r.aanvragerEmail;
    const docentNaam = r.leerkracht || "Leerkracht";
    const kistNaam = r.kist || "Lesmateriaal";
    const periodeNaam = per ? `${per.naam} (${window.formatteerDatumNL(per.start)} t/m ${window.formatteerDatumNL(per.eind)})` : "de gereserveerde periode";
    const schoolNaam = r.school || "de schoollocatie";
    const beheerderNaam = localStorage.getItem('ww_huidige_leerkracht') || "Beheerder Verwonderlab";

    if (!docentEmail || !docentEmail.includes('@')) {
        alert(`✅ Reservering voor '${kistNaam}' is geaccepteerd!

Let op: er is geen e-mailadres gekoppeld aan deze aanvraag voor ${docentNaam}. Er is daarom geen e-mail verstuurd.`);
        return;
    }

    const templates = (typeof window.getEmailTemplates === 'function') ? window.getEmailTemplates() : defaultEmailTemplates;
    const tpl = (templates && templates.goedkeuring) ? templates.goedkeuring : defaultEmailTemplates.goedkeuring;

    const portalLink = "https://verwonderlabportaal.vercel.app/";
    const vervang = (txt) => {
        return (txt || "")
            .replace(/\{naam\}/g, docentNaam)
            .replace(/\{docent\}/g, docentNaam)
            .replace(/\{kist\}/g, kistNaam)
            .replace(/\{materiaal\}/g, kistNaam)
            .replace(/\{periode\}/g, periodeNaam)
            .replace(/\{school\}/g, schoolNaam)
            .replace(/\{locatie\}/g, schoolNaam)
            .replace(/\{beheerder\}/g, beheerderNaam)
            .replace(/\{portal_link\}/g, portalLink)
            .replace(/\{opmerking\}/g, r.opmerking || r.toelichting || '')
            .replace(/\{toelichting\}/g, r.opmerking || r.toelichting || '')
            .replace(/\{datum\}/g, new Date().toLocaleDateString('nl-NL'));
    };

    const mailOnderwerp = vervang(tpl.onderwerp || defaultEmailTemplates.goedkeuring.onderwerp);
    const mailTekst = vervang(tpl.tekst || defaultEmailTemplates.goedkeuring.tekst);

    // 1. Probeer automatische verzending via Vercel Serverless API (/api/send-email)
    let isVerzondenViaServer = false;
    try {
        const msToken = typeof window.getMicrosoftIdToken === 'function'
            ? window.getMicrosoftIdToken()
            : localStorage.getItem('ww_ms_id_token');
        const response = await fetch('/api/send-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(msToken ? { 'Authorization': `Bearer ${msToken}` } : {})
            },
            body: JSON.stringify({
                to: docentEmail,
                leerkracht: docentNaam,
                kist: kistNaam,
                periode: periodeNaam,
                school: schoolNaam,
                approvedBy: beheerderNaam
            })
        });

        if (response.ok) {
            const result = await response.json();
            if (result.sent) {
                isVerzondenViaServer = true;
            }
        }
    } catch (apiError) {
        console.warn("Serverless mail API niet bereikbaar:", apiError);
    }

    if (isVerzondenViaServer) {
        alert(`✅ Reservering goedgekeurd!

Er is automatisch een bevestigingsmail verstuurd naar ${docentNaam} (${docentEmail}).`);
    } else {
        // 2. Open direct de geïnstalleerde Microsoft Outlook Desktop app
        window.openInOutlook(docentEmail, mailOnderwerp, mailTekst);

        setTimeout(() => {
            alert(`✅ Reservering voor '${kistNaam}' is goedgekeurd!

Microsoft Outlook (geïnstalleerde app) is geopend met de kant-en-klare bevestigingsmail voor ${docentNaam} (${docentEmail}).

Klik in Outlook op 'Verzenden' om de mail te versturen.`);
        }, 150);
    }
};
window.actieReserveringVerwijderen = async function(id, event) {
    if (event && event.preventDefault) event.preventDefault();
    if (event && event.stopPropagation) event.stopPropagation();

    const targetRes = reserveringen.find(r => r.id == id || String(r.id) === String(id) || (r._docId && r._docId === String(id)));
    const kistNaam = targetRes ? targetRes.kist : 'deze reservering';
    const leerkrachtNaam = targetRes ? (targetRes.leerkracht || '') : '';
    const docId = targetRes ? targetRes._docId : null;

    if (!confirm(`Weet je zeker dat je de reservering van '${kistNaam}' ${leerkrachtNaam ? 'voor ' + leerkrachtNaam : ''} definitief wilt verwijderen?\n\nDeze actie kan niet ongedaan worden gemaakt.`)) {
        return;
    }

    // 1. Voeg toe aan lijst met definitief verwijderde ID's zodat deze NOOIT meer terugkomt
    const idStr = id.toString();
    if (!verwijderdeReserveringen.includes(idStr)) {
        verwijderdeReserveringen.push(idStr);
    }
    if (docId && !verwijderdeReserveringen.includes(docId)) {
        verwijderdeReserveringen.push(docId);
    }
    localStorage.setItem('ww_verwijderde_reserveringen_v1', JSON.stringify(verwijderdeReserveringen));

    // 2. Verwijder direct uit de lokale lijst
    reserveringen = reserveringen.filter(r => r.id != id && String(r.id) !== idStr && (!docId || r._docId !== docId));
    slaDataOp();

    // 3. Update alle tabellen en overzichten direct
    if (window.renderBeheerdersTabellen) window.renderBeheerdersTabellen();
    if (window.updateKalenderEnLijst) window.updateKalenderEnLijst();
    if (window.renderMijnReserveringen) window.renderMijnReserveringen();
    if (window.renderStatistiekenTab) window.renderStatistiekenTab();
    if (window.renderReserveringsGrid) window.renderReserveringsGrid();

    // 4. Synchroniseer naar Cloud instellingen/verwijderde_items
    if (window.syncVerwijderdeItemsToCloud) {
        window.syncVerwijderdeItemsToCloud().catch(console.warn);
    }

    // 5. Verwijder uit Cloud Firestore collectie 'reserveringen'
    if (window.deleteReserveringFromCloud) {
        try {
            await window.deleteReserveringFromCloud(id, docId, targetRes);
        } catch (e) {
            console.warn("Cloud delete reservering fout:", e);
        }
    }
};

window.openBewerkReserveringModal = function(id, event) {
    if (event && event.preventDefault) event.preventDefault();
    if (event && event.stopPropagation) event.stopPropagation();

    const r = reserveringen.find(x => x.id == id || String(x.id) === String(id));
    if (!r) {
        alert("⚠️ Reservering niet gevonden.");
        return;
    }

    const modal = document.getElementById('modalReserveringBewerken');
    if (!modal) return;

    if (document.getElementById('bewerkResId')) document.getElementById('bewerkResId').value = r.id;
    if (document.getElementById('bewerkResLeerkracht')) document.getElementById('bewerkResLeerkracht').value = r.leerkracht || '';
    if (document.getElementById('bewerkResEmail')) document.getElementById('bewerkResEmail').value = r.aanvragerEmail || '';
    if (document.getElementById('bewerkResStatus')) document.getElementById('bewerkResStatus').value = r.status || 'In afwachting';
    if (document.getElementById('bewerkResOpmerking')) document.getElementById('bewerkResOpmerking').value = r.opmerking || r.toelichting || '';

    // Kisten dropdown
    const kistSelect = document.getElementById('bewerkResKist');
    if (kistSelect) {
        const materialen = Array.from(new Set([
            ...leskisten.map(k => k.naam || k.titel),
            ...reserveringen.map(res => res.kist),
            'mTiny', 'VR Brillen set 1 (4 items)', 'VR Brillen set 2 (4 items)', 'Greenscreenbox nr. 1', 'Greenscreenbox nr. 2', 'Greenscreenbox nr. 3',
            'Infento Talent Kit (groepsset)', 'Infento: discovery set (groepsset)', 'Lego Education Spike Essential (6 boxen)', 'Lego Education Spike Prime (6 boxen)',
            'Lego Education Bricq (2 items)', 'Micro:bit groepsset (20+ items)', 'Photon Robot', 'Dash Robot', '3d pennen groepsset (5 items)',
            '3D printer nr. 1', '3d printer nr. 2', 'Intelino groepsset (4 items)', 'Osmo pakket A (2 items)', 'Osmo pakket B (2 items)',
            'Sphero Indi groepsset (8 items)', 'Sphero Mini', 'Ozobot groepsset (12 items)', 'Beaverbot 1', 'Beaverbot 2', 'Easi scope (6 items) 1',
            'Virtuali-Tee', 'Duplo Coding Express', 'Kiene Klanken en vormen', 'Piximakey nr. 1', 'Piximakey nr. 2', 'Podcaststudio klein',
            'Podcaststudio groot', 'Plugo', 'Makey Makey', '4 iPads', 'N/A (Algemeen)'
        ].filter(Boolean))).sort((a, b) => a.localeCompare(b, 'nl'));

        kistSelect.innerHTML = materialen.map(m => {
            const isSel = (m.toLowerCase().trim() === (r.kist || '').toLowerCase().trim()) ? 'selected' : '';
            return `<option value="${m}" ${isSel}>${m}</option>`;
        }).join('');
    }

    // Scholen dropdown
    const schoolSelect = document.getElementById('bewerkResSchool');
    if (schoolSelect) {
        schoolSelect.innerHTML = scholen.map(s => {
            const isSel = (s.naam.toLowerCase().trim() === (r.school || '').toLowerCase().trim()) ? 'selected' : '';
            return `<option value="${s.naam}" ${isSel}>${s.naam}</option>`;
        }).join('');
    }

    // Periodes dropdown
    const periodeSelect = document.getElementById('bewerkResPeriode');
    if (periodeSelect) {
        const rPeriodeId = r.periodeId || (window.vindPeriode ? window.vindPeriode(r)?.id : null);
        periodeSelect.innerHTML = periodes.map(p => {
            const isSel = (p.id == rPeriodeId || String(p.id) === String(rPeriodeId)) ? 'selected' : '';
            return `<option value="${p.id}" ${isSel}>${p.naam} (${window.formatteerDatumNL(p.start)} t/m ${window.formatteerDatumNL(p.eind)})</option>`;
        }).join('');
    }

    modal.style.display = 'flex';
};

window.slaBewerkteReserveringOp = async function(event) {
    if (event && event.preventDefault) event.preventDefault();

    const id = document.getElementById('bewerkResId')?.value;
    const kist = document.getElementById('bewerkResKist')?.value;
    const leerkracht = document.getElementById('bewerkResLeerkracht')?.value.trim();
    const email = document.getElementById('bewerkResEmail')?.value.trim();
    const school = document.getElementById('bewerkResSchool')?.value;
    const periodeId = document.getElementById('bewerkResPeriode')?.value;
    const status = document.getElementById('bewerkResStatus')?.value || 'In afwachting';
    const opmerking = document.getElementById('bewerkResOpmerking')?.value.trim();
    const btn = document.getElementById('btnOpslaanBewerkteReservering');

    if (!id || !kist || !leerkracht || !email || !school || !periodeId) {
        alert("⚠️ Vul alstublieft alle verplichte velden in.");
        return;
    }

    const rIdx = reserveringen.findIndex(x => x.id == id || String(x.id) === String(id));
    if (rIdx === -1) {
        alert("⚠️ Reservering niet gevonden.");
        return;
    }

    const origBtnText = btn ? btn.innerText : '';
    if (btn) {
        btn.innerText = '⏳ Bezig met opslaan...';
        btn.disabled = true;
    }

    const gekozenPeriodeObj = periodes.find(p => p.id == periodeId || String(p.id) === String(periodeId));
    const gekozenPeriodeNaam = gekozenPeriodeObj ? gekozenPeriodeObj.naam : `Periode ${periodeId} schooljaar 2026/2027`;

    // Pas de reservering aan
    reserveringen[rIdx].kist = kist;
    reserveringen[rIdx].leerkracht = leerkracht;
    reserveringen[rIdx].aanvragerEmail = email;
    reserveringen[rIdx].school = school;
    reserveringen[rIdx].periodeId = parseInt(periodeId) || periodeId;
    reserveringen[rIdx].periode = gekozenPeriodeNaam;
    reserveringen[rIdx].periodeNaam = gekozenPeriodeNaam;
    reserveringen[rIdx].status = status;
    reserveringen[rIdx].toelichting = opmerking;
    reserveringen[rIdx].opmerking = opmerking;

    slaDataOp();

    if (window.renderBeheerdersTabellen) window.renderBeheerdersTabellen();
    if (window.updateKalenderEnLijst) window.updateKalenderEnLijst();
    if (window.renderMijnReserveringen) window.renderMijnReserveringen();
    if (window.renderStatistiekenTab) window.renderStatistiekenTab();
    if (window.renderReserveringsGrid) window.renderReserveringsGrid();

    // Sla direct op in Cloud Firestore
    if (window.updateChecklistInCloud) {
        try {
            await window.updateChecklistInCloud(id, {
                kist: kist,
                leerkracht: leerkracht,
                aanvragerEmail: email,
                school: school,
                periodeId: parseInt(periodeId) || periodeId,
                periode: gekozenPeriodeNaam,
                periodeNaam: gekozenPeriodeNaam,
                status: status,
                toelichting: opmerking,
                opmerking: opmerking
            });
        } catch (err) {
            console.warn("Cloud update reservering waarschuwing:", err);
        }
    }

    if (btn) {
        btn.innerText = origBtnText;
        btn.disabled = false;
    }

    window.sluitAlleModals();
    alert(`✅ Reservering voor '${kist}' (${leerkracht}) is succesvol bijgewerkt!`);
};
window.updateChecklist = async function(id, veld, waarde) {
    const r = reserveringen.find(x => x.id == id);
    const cloudPatch = { [veld]: waarde };
    if (r) {
        r[veld] = waarde;
        if (veld === 'nietOpgehaald' && waarde === true) {
            r.opgehaald = false;
            cloudPatch.opgehaald = false;
        } else if (veld === 'opgehaald' && waarde === true) {
            r.nietOpgehaald = false;
            cloudPatch.nietOpgehaald = false;
        }
    }
    slaDataOp();
    if (window.renderBeheerdersTabellen) window.renderBeheerdersTabellen();
    if (typeof window.renderZwarteLijstTab === 'function') window.renderZwarteLijstTab();
    if (window.updateChecklistInCloud) window.updateChecklistInCloud(id, cloudPatch);
};

window.renderAdminBeschikbaarheidTab = function() {
    const container = document.getElementById('adminBeschikbaarheidContainer');
    const summaryEl = document.getElementById('adminBeschikbaarheidSamenvatting');
    const perSel = document.getElementById('adminBeschikbaarPeriodeFilter');
    const statusSel = document.getElementById('adminBeschikbaarStatusFilter');
    const dgSel = document.getElementById('adminBeschikbaarDoelgroepFilter');
    const zoekEl = document.getElementById('adminBeschikbaarZoek');
    if (!container) return;

    const gesorteerdePeriodes = [...(periodes || [])].sort((a, b) => (parseInt(a.id) || 0) - (parseInt(b.id) || 0));
    if (perSel) {
        const huidigeVal = perSel.value;
        const verwachteLen = gesorteerdePeriodes.length + 1;
        if (perSel.options.length !== verwachteLen) {
            perSel.innerHTML = `<option value="Alle">Alle periodes (${gesorteerdePeriodes.length})</option>` +
                gesorteerdePeriodes.map(p => `<option value="${escapeHtml(String(p.id))}">${escapeHtml(p.naam)} (${escapeHtml(window.formatteerDatumNL(p.start))} t/m ${escapeHtml(window.formatteerDatumNL(p.eind))})</option>`).join('');
            if (huidigeVal && Array.from(perSel.options).some(o => o.value === huidigeVal)) {
                perSel.value = huidigeVal;
            } else if (gesorteerdePeriodes.length > 0) {
                const nu = new Date();
                nu.setHours(0, 0, 0, 0);
                const huidigeOfEerste = gesorteerdePeriodes.find(p => p.eind && new Date(p.eind) >= nu) || gesorteerdePeriodes[0];
                perSel.value = String(huidigeOfEerste.id);
            }
        }
    }

    const gekozenPeriode = perSel ? perSel.value : 'Alle';
    const gekozenStatus = statusSel ? statusSel.value : 'Beschikbaar';
    const gekozenDg = dgSel ? dgSel.value : 'Alle';
    const zoekTerm = (zoekEl ? zoekEl.value : '').toLowerCase().trim();

    const actievePeriodes = gekozenPeriode === 'Alle'
        ? gesorteerdePeriodes
        : gesorteerdePeriodes.filter(p => String(p.id) === String(gekozenPeriode));

    const gefilterdeKisten = [...(leskisten || [])]
        .filter(k => k && k.naam)
        .filter(k => gekozenDg === 'Alle' || (k.doelgroep || '').toLowerCase().includes(gekozenDg.toLowerCase()))
        .filter(k => !zoekTerm || (k.naam || '').toLowerCase().includes(zoekTerm) || (k.doelgroep || '').toLowerCase().includes(zoekTerm))
        .sort((a, b) => (a.naam || '').localeCompare((b.naam || ''), 'nl', { sensitivity: 'base', numeric: true }));

    if (actievePeriodes.length === 0 || gefilterdeKisten.length === 0) {
        if (summaryEl) summaryEl.innerHTML = '';
        container.innerHTML = `<div style="text-align: center; padding: 30px; color: #64748b; background: #f8fafc; border-radius: 12px;">Geen periodes of materialen gevonden voor deze selectie.</div>`;
        return;
    }

    const zoekReserveringVoor = (kist, periodeId) => (reserveringen || []).find(r =>
        r && r.status !== 'Afgewezen' &&
        (String(r.periodeId) === String(periodeId)) &&
        typeof window.isZelfdeKist === 'function' && window.isZelfdeKist(r.kist, kist.naam, r.kistId, kist.id)
    );

    let totaalVrij = 0;
    let totaalBezet = 0;
    let totaalReparatie = 0;

    const blokkenHtml = actievePeriodes.map(p => {
        const items = gefilterdeKisten.map(k => {
            const inReparatie = (k.status || '').toLowerCase() === 'reparatie';
            const bezet = !inReparatie && typeof window.isKistGereserveerdInPeriode === 'function' && window.isKistGereserveerdInPeriode(k.naam, p.id, k.id);
            const res = bezet ? zoekReserveringVoor(k, p.id) : null;
            if (inReparatie) totaalReparatie++;
            else if (bezet) totaalBezet++;
            else totaalVrij++;
            return { kist: k, inReparatie, bezet, res };
        });

        const zichtbaar = items.filter(it => {
            if (gekozenStatus === 'Beschikbaar') return !it.inReparatie && !it.bezet;
            if (gekozenStatus === 'Bezet') return it.inReparatie || it.bezet;
            return true;
        });

        const vrijCount = items.filter(it => !it.inReparatie && !it.bezet).length;
        const bezetCount = items.filter(it => it.bezet).length;

        const rijenHtml = zichtbaar.length === 0
            ? `<tr><td colspan="3" style="text-align: center; padding: 20px; color: #64748b;">Geen materialen in deze filterweergave voor deze periode.</td></tr>`
            : zichtbaar.map(it => {
                let badgeHtml = `<span style="background: #dcfce7; color: #166534; border: 1px solid #86efac; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700;">✅ Beschikbaar</span>`;
                let detailTekst = '<span style="color: #16a34a; font-size: 12.5px;">Direct te reserveren</span>';
                if (it.inReparatie) {
                    badgeHtml = `<span style="background: #f1f5f9; color: #475569; border: 1px solid #cbd5e1; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700;">🔧 In reparatie</span>`;
                    detailTekst = '<span style="color: #64748b; font-size: 12.5px;">Tijdelijk niet beschikbaar</span>';
                } else if (it.bezet) {
                    const statusBadge = it.res && it.res.status === 'Geaccepteerd' ? 'Geaccepteerd' : 'In afwachting';
                    badgeHtml = `<span style="background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700;">🔒 Bezet (${escapeHtml(statusBadge)})</span>`;
                    detailTekst = it.res
                        ? `<span style="color: #475569; font-size: 12.5px;"><strong>${escapeHtml(it.res.leerkracht || 'Collega')}</strong> &bull; ${escapeHtml(it.res.school || '-')}</span>`
                        : '<span style="color: #64748b; font-size: 12.5px;">Gereserveerd</span>';
                }
                return `<tr>
                    <td style="padding: 10px 14px;">
                        <strong style="color: #0f172a;">${escapeHtml(it.kist.naam)}</strong><br>
                        <span style="font-size: 11.5px; color: #64748b;">${escapeHtml(it.kist.doelgroep || 'Alle groepen')}</span>
                    </td>
                    <td style="padding: 10px 14px;">${badgeHtml}</td>
                    <td style="padding: 10px 14px;">${detailTekst}</td>
                </tr>`;
            }).join('');

        return `
            <div style="background: #fff; border: 1.5px solid #e2e8f0; border-radius: 14px; margin-bottom: 18px; overflow: hidden;">
                <div style="background: #f8fafc; padding: 14px 18px; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
                    <div>
                        <strong style="font-size: 15px; color: #0f172a;">${escapeHtml(p.naam)}</strong>
                        <span style="font-size: 13px; color: #64748b; margin-left: 8px;">${escapeHtml(window.formatteerDatumNL(p.start))} t/m ${escapeHtml(window.formatteerDatumNL(p.eind))}</span>
                    </div>
                    <div style="display: flex; gap: 8px; font-size: 12.5px; font-weight: 700;">
                        <span style="background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px;">✅ ${vrijCount} beschikbaar</span>
                        <span style="background: #fee2e2; color: #991b1b; padding: 4px 10px; border-radius: 999px;">🔒 ${bezetCount} bezet</span>
                    </div>
                </div>
                <div class="table-responsive-wrapper">
                    <table class="data-table" style="margin: 0;">
                        <thead>
                            <tr>
                                <th>Materiaal</th>
                                <th>Status</th>
                                <th>Info / Gereserveerd door</th>
                            </tr>
                        </thead>
                        <tbody>${rijenHtml}</tbody>
                    </table>
                </div>
            </div>
        `;
    }).join('');

    if (summaryEl) {
        summaryEl.innerHTML = `
            <span style="background: #dcfce7; color: #166534; border: 1px solid #86efac; padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 700;">✅ ${totaalVrij} keer beschikbaar</span>
            <span style="background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 700;">🔒 ${totaalBezet} bezet</span>
            ${totaalReparatie > 0 ? `<span style="background: #f1f5f9; color: #475569; border: 1px solid #cbd5e1; padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 700;">🔧 ${totaalReparatie} in reparatie</span>` : ''}
        `;
    }
    container.innerHTML = blokkenHtml;
};

window.kopieerAdminBeschikbaarheid = async function() {
    const perSel = document.getElementById('adminBeschikbaarPeriodeFilter');
    const dgSel = document.getElementById('adminBeschikbaarDoelgroepFilter');
    const gekozenPeriode = perSel ? perSel.value : 'Alle';
    const gekozenDg = dgSel ? dgSel.value : 'Alle';

    const gesorteerdePeriodes = [...(periodes || [])].sort((a, b) => (parseInt(a.id) || 0) - (parseInt(b.id) || 0));
    const actievePeriodes = gekozenPeriode === 'Alle'
        ? gesorteerdePeriodes
        : gesorteerdePeriodes.filter(p => String(p.id) === String(gekozenPeriode));

    const gefilterdeKisten = [...(leskisten || [])]
        .filter(k => k && k.naam && (k.status || '').toLowerCase() !== 'reparatie')
        .filter(k => gekozenDg === 'Alle' || (k.doelgroep || '').toLowerCase().includes(gekozenDg.toLowerCase()))
        .sort((a, b) => (a.naam || '').localeCompare((b.naam || ''), 'nl', { sensitivity: 'base', numeric: true }));

    const lijnen = [];
    actievePeriodes.forEach(p => {
        const vrije = gefilterdeKisten.filter(k => !(typeof window.isKistGereserveerdInPeriode === 'function' && window.isKistGereserveerdInPeriode(k.naam, p.id, k.id)));
        lijnen.push(`📅 ${p.naam} (${window.formatteerDatumNL(p.start)} t/m ${window.formatteerDatumNL(p.eind)}) — ${vrije.length} beschikbaar:`);
        if (vrije.length === 0) {
            lijnen.push('  • Geen materialen meer beschikbaar');
        } else {
            vrije.forEach(k => lijnen.push(`  • ${k.naam} (${k.doelgroep || 'Alle groepen'})`));
        }
        lijnen.push('');
    });

    const tekst = lijnen.join('\n').trim();
    try {
        await navigator.clipboard.writeText(tekst);
        alert('✅ De lijst met beschikbare materialen is gekopieerd naar je klembord! Je kunt hem nu direct plakken in een mail of bericht.');
    } catch (e) {
        prompt('Kopieer onderstaande lijst:', tekst);
    }
};

window.renderZwarteLijstTab = function() {
    const collegaBody = document.getElementById('zwarteLijstCollegaBody');
    const detailBody = document.getElementById('zwarteLijstDetailBody');
    if (!collegaBody && !detailBody) return;

    const nietOpgehaaldItems = (reserveringen || []).filter(r => r && r.nietOpgehaald === true);

    if (collegaBody) {
        if (nietOpgehaaldItems.length === 0) {
            collegaBody.innerHTML = `<tr><td colspan="4" style="text-align: center; padding: 25px; color: #64748b;">Nog geen collega's op de zwarte lijst.</td></tr>`;
        } else {
            const perCollega = new Map();
            nietOpgehaaldItems.forEach(r => {
                const email = (r.aanvragerEmail || '').trim().toLowerCase();
                const naam = (r.leerkracht || 'Onbekend').trim();
                const school = (r.school || 'Onbekend').trim();
                const key = email || `${naam.toLowerCase()}###${school.toLowerCase()}`;
                if (!perCollega.has(key)) {
                    perCollega.set(key, { naam, email, school, items: [] });
                }
                const entry = perCollega.get(key);
                if (school && school !== 'Onbekend' && !entry.school.includes(school)) {
                    entry.school = entry.school === 'Onbekend' ? school : `${entry.school}, ${school}`;
                }
                entry.items.push(r);
            });

            const gesorteerd = Array.from(perCollega.values()).sort((a, b) => b.items.length - a.items.length);
            collegaBody.innerHTML = gesorteerd.map(entry => {
                const count = entry.items.length;
                const badgeKleur = count >= 2 ? '#dc2626' : '#f59e0b';
                const samenvatting = entry.items.map(it => {
                    const per = periodes.find(p => p.id == it.periodeId);
                    return `${escapeHtml(it.kist || '-')} (${escapeHtml(per ? per.naam : (it.periode || 'Onbekend'))})`;
                }).join('<br>');
                return `<tr>
                    <td style="padding: 12px 14px;">
                        <strong style="color: #0f172a;">${escapeHtml(entry.naam)}</strong><br>
                        <span style="font-size: 12px; color: #64748b;">${escapeHtml(entry.email || '')}</span>
                    </td>
                    <td style="padding: 12px 14px; color: #334155;">${escapeHtml(entry.school)}</td>
                    <td style="padding: 12px 14px; text-align: center;">
                        <span style="background: ${badgeKleur}; color: #fff; font-weight: 800; font-size: 13px; padding: 4px 12px; border-radius: 999px; display: inline-block;">${count}x</span>
                    </td>
                    <td style="padding: 12px 14px; font-size: 12.5px; color: #475569;">${samenvatting}</td>
                </tr>`;
            }).join('');
        }
    }

    if (detailBody) {
        if (nietOpgehaaldItems.length === 0) {
            detailBody.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 25px; color: #64748b;">Geen niet-opgehaalde reserveringen gevonden.</td></tr>`;
        } else {
            detailBody.innerHTML = [...nietOpgehaaldItems].sort((a, b) => (b.id || 0) - (a.id || 0)).map(r => {
                const per = periodes.find(p => p.id == r.periodeId);
                return `<tr>
                    <td style="padding: 12px 14px; font-weight: 700; color: #0f172a;">${escapeHtml(r.kist || '-')}</td>
                    <td style="padding: 12px 14px;">
                        <div style="font-weight: 600; color: #1e293b;">${escapeHtml(r.leerkracht || 'Onbekend')}</div>
                        <div style="font-size: 12px; color: #64748b;">${escapeHtml(r.aanvragerEmail || '')}</div>
                    </td>
                    <td style="padding: 12px 14px; color: #334155;">${escapeHtml(r.school || '-')}</td>
                    <td style="padding: 12px 14px; font-size: 12.5px; color: #475569;">${escapeHtml(per ? per.naam : (r.periode || '-'))}</td>
                    <td style="padding: 12px 14px; text-align: right;">
                        <button type="button" class="btn-table-edit" onclick="window.updateChecklist(${Number(r.id)}, 'nietOpgehaald', false)">↩️ Ongedaan maken</button>
                    </td>
                </tr>`;
            }).join('');
        }
    }
};

window.stuurFeedbackFormulier = function(resId) {
    const r = reserveringen.find(res => res.id == resId);
    if (!r) {
        alert("Reservering niet gevonden.");
        return;
    }

    let email = (r.aanvragerEmail || "").trim();
    if (!email) {
        const ingevuldeMail = prompt("Er is nog geen e-mailadres gekoppeld aan deze leerkracht. Vul het e-mailadres in om het feedbackformulier te versturen:", "naam@wonderwijs.nl");
        if (!ingevuldeMail || !ingevuldeMail.includes('@')) {
            alert("⚠️ Geen geldig e-mailadres opgegeven.");
            return;
        }
        email = ingevuldeMail.trim();
        r.aanvragerEmail = email;
        slaDataOp();
    }

    const per = periodes.find(p => p.id == r.periodeId);
    const periodeNaam = per ? per.naam : (r.periodeNaam || "afgelopen periode");
    const kistNaam = r.kist || "de leskist";
    const docentNaam = r.leerkracht || "collega";
    const schoolNaam = r.school || "";

    // Genereer de unieke URL naar het feedbackformulier
    const currentUrl = new URL(window.location.href);
    const basePath = currentUrl.pathname.substring(0, currentUrl.pathname.lastIndexOf('/') + 1);
    const feedbackUrl = `${currentUrl.origin}${basePath}feedback?resId=${encodeURIComponent(r.id)}&kist=${encodeURIComponent(kistNaam)}&periode=${encodeURIComponent(periodeNaam)}&docent=${encodeURIComponent(docentNaam)}&email=${encodeURIComponent(email)}&school=${encodeURIComponent(schoolNaam)}`;

    const tpls = typeof window.getEmailTemplates === 'function' ? window.getEmailTemplates() : defaultEmailTemplates;
    const fbTpl = (tpls && tpls.feedback) ? tpls.feedback : defaultEmailTemplates.feedback;
    const beheerderNaam = localStorage.getItem('ww_huidige_leerkracht') || "Het Verwonderlab Team";
    const portalLink = `${currentUrl.origin}/`;

    const vulVeldenIn = (txt) => (txt || "")
        .replace(/\{naam\}/g, docentNaam)
        .replace(/\{docent\}/g, docentNaam)
        .replace(/\{kist\}/g, kistNaam)
        .replace(/\{materiaal\}/g, kistNaam)
        .replace(/\{periode\}/g, periodeNaam)
        .replace(/\{school\}/g, schoolNaam)
        .replace(/\{locatie\}/g, schoolNaam)
        .replace(/\{beheerder\}/g, beheerderNaam)
        .replace(/\{feedback_link\}/g, feedbackUrl)
        .replace(/\{portal_link\}/g, portalLink)
        .replace(/\{datum\}/g, new Date().toLocaleDateString('nl-NL'));

    const subject = vulVeldenIn(fbTpl.onderwerp || defaultEmailTemplates.feedback.onderwerp);
    const body = vulVeldenIn(fbTpl.tekst || defaultEmailTemplates.feedback.tekst);

    // 1. Open direct in Outlook (Microsoft 365)
    window.openInOutlook(email, subject, body);

    // 2. Registreer verzendstatus
    r.feedbackVerstuurd = true;
    r.feedbackVerstuurdOp = new Date().toISOString().split('T')[0];
    slaDataOp();
    if (typeof window.updateChecklistInCloud === "function") {
        window.updateChecklistInCloud(r.id, { 
            feedbackVerstuurd: true, 
            feedbackVerstuurdOp: r.feedbackVerstuurdOp,
            aanvragerEmail: email
        });
    }

    if (typeof window.renderBeheerdersTabellen === "function") {
        window.renderBeheerdersTabellen();
    }
};

window.bekijkIngevuldeFeedback = function(resId) {
    const r = reserveringen.find(res => res.id == resId);
    let item = (feedbackLijst || []).find(f => f.resId == resId);
    if (!item && r && r.feedbackData) item = r.feedbackData;

    if (!item) {
        alert("Er is nog geen ingevulde evaluatie gevonden voor deze reservering.");
        return;
    }

    const modal = document.getElementById('feedbackDetailModal');
    if (!modal) return;

    if (document.getElementById('feedbackModalKist')) document.getElementById('feedbackModalKist').innerText = item.kist || (r ? r.kist : "Leskist");
    if (document.getElementById('feedbackModalDocent')) document.getElementById('feedbackModalDocent').innerText = `${item.docent || ''} (${item.email || ''}) • ${item.school || ''}`;
    if (document.getElementById('feedbackModalPeriode')) document.getElementById('feedbackModalPeriode').innerText = item.periode || '';

    // Sterren
    const sterrenAantal = item.sterren || 5;
    let sterrenHTML = '';
    for (let i = 1; i <= 5; i++) {
        sterrenHTML += `<span style="font-size: 22px; color: ${i <= sterrenAantal ? '#f59e0b' : '#cbd5e1'};">★</span>`;
    }
    if (document.getElementById('feedbackModalSterren')) {
        document.getElementById('feedbackModalSterren').innerHTML = `${sterrenHTML} <strong style="margin-left: 8px; color: #b45309; font-size: 13.5px;">${sterrenAantal} / 5 sterren</strong>`;
    }

    if (document.getElementById('feedbackModalEnthousiasme')) document.getElementById('feedbackModalEnthousiasme').innerText = item.enthousiasme || 'Niet ingevuld';
    if (document.getElementById('feedbackModalCompleet')) document.getElementById('feedbackModalCompleet').innerText = item.compleetheid || 'Niet ingevuld';
    if (document.getElementById('feedbackModalToelichting')) document.getElementById('feedbackModalToelichting').innerText = item.toelichting || '(Geen toelichting opgegeven)';

    // DG Doelen
    const domeinen = item.dgDomeinen || [];
    const doelenContainer = document.getElementById('feedbackModalDoelen');
    if (doelenContainer) {
        if (domeinen.length > 0) {
            doelenContainer.innerHTML = domeinen.map(d => `<span style="background: rgba(140, 198, 63, 0.15); color: #166534; font-weight: 700; padding: 4px 10px; border-radius: 9999px; font-size: 12px; display: inline-block; margin: 3px;">🎯 ${d}</span>`).join('');
        } else {
            doelenContainer.innerText = 'Geen specifieke domeinen aangevinkt.';
        }
    }

    if (document.getElementById('feedbackModalOpdracht')) document.getElementById('feedbackModalOpdracht').innerText = item.specifiekeOpdracht || 'Geen specifieke opdracht vermeld.';

    // Foto's
    const fotos = item.fotos || [];
    const fotoContainer = document.getElementById('feedbackModalFotos');
    if (fotoContainer) {
        if (fotos.length > 0) {
            fotoContainer.innerHTML = fotos.map(src => `
                <a href="${src}" target="_blank" style="display: block; width: 110px; height: 85px; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.1); border: 1px solid #cbd5e1;">
                    <img src="${src}" style="width: 100%; height: 100%; object-fit: cover;">
                </a>
            `).join('');
        } else {
            fotoContainer.innerHTML = '<span style="color: #64748b; font-size: 13px;">Geen foto\'s geüpload bij deze evaluatie.</span>';
        }
    }

    const onedriveEl = document.getElementById('feedbackModalOneDrive');
    if (onedriveEl) {
        if (item.onedriveLink) {
            onedriveEl.innerHTML = `🔗 <a href="${item.onedriveLink}" target="_blank" style="color: #0284c7; font-weight: 700; text-decoration: underline;">Open gedeelde SharePoint / OneDrive fotomap</a>`;
            onedriveEl.style.display = 'block';
        } else {
            onedriveEl.style.display = 'none';
        }
    }

    const quoteBox = document.getElementById('feedbackModalQuoteContainer');
    if (quoteBox) {
        if (item.quote) {
            document.getElementById('feedbackModalQuote').innerText = `"${item.quote}"`;
            quoteBox.style.display = 'block';
        } else {
            quoteBox.style.display = 'none';
        }
    }

    const extraVragenContainer = document.getElementById('feedbackModalExtraVragenContainer');
    const extraVragenList = document.getElementById('feedbackModalExtraVragenList');
    if (extraVragenContainer && extraVragenList) {
        const extraAntwoorden = item.extraAntwoorden || [];
        if (Array.isArray(extraAntwoorden) && extraAntwoorden.length > 0) {
            extraVragenList.innerHTML = extraAntwoorden.map(ea => `
                <div style="background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 12px; padding: 10px 14px;">
                    <div style="font-size: 11.5px; font-weight: 700; color: #475569; margin-bottom: 3px;">${ea.vraag}</div>
                    <div style="font-size: 13.5px; font-weight: 700; color: #0f172a;">${ea.antwoord || '<em style="color:#94a3b8; font-weight:normal;">Niet beantwoord</em>'}</div>
                </div>
            `).join('');
            extraVragenContainer.style.display = 'block';
        } else {
            extraVragenContainer.style.display = 'none';
        }
    }

    modal.style.display = 'flex';
};

window.toggleMeldingStatus = async function(id) { let m = meldingen.find(x => x.id == id); if(m) { m.status = m.status === 'Open' ? 'Opgelost' : 'Open'; slaDataOp(); if(window.renderBeheerdersTabellen) window.renderBeheerdersTabellen(); if(window.updateMeldingStatusInCloud) await window.updateMeldingStatusInCloud(id, m.status); } }
window.deleteMelding = async function(id) { if(confirm("Weet je zeker dat je deze melding wilt verwijderen?")) { meldingen = meldingen.filter(m => m.id != id); slaDataOp(); if(window.renderBeheerdersTabellen) window.renderBeheerdersTabellen(); if(window.deleteMeldingFromCloud) await window.deleteMeldingFromCloud(id); } }
window.deletePeriode = async function(id) {
    if (confirm("Weet je zeker dat je deze periode wilt verwijderen?")) {
        const idStr = id.toString();
        const pObj = periodes.find(p => p.id == id || String(p.id) === idStr);
        const pNum = pObj ? window.getPeriodeNummer(pObj) : null;
        const docId = pObj ? pObj._docId : null;

        if (!verwijderdePeriodes.includes(idStr)) {
            verwijderdePeriodes.push(idStr);
        }
        if (pNum && !verwijderdePeriodes.includes(String(pNum))) {
            verwijderdePeriodes.push(String(pNum));
        }
        if (docId && !verwijderdePeriodes.includes(docId)) {
            verwijderdePeriodes.push(docId);
        }
        localStorage.setItem('ww_verwijderde_periodes_v1', JSON.stringify(verwijderdePeriodes));

        periodes = periodes.filter(p => p.id != id && String(p.id) !== idStr && (!pNum || window.getPeriodeNummer(p) !== pNum));
        slaDataOp();

        if (window.renderBeheerdersTabellen) window.renderBeheerdersTabellen();
        if (window.updateKalenderEnLijst) window.updateKalenderEnLijst();

        if (window.syncVerwijderdeItemsToCloud) {
            window.syncVerwijderdeItemsToCloud().catch(console.warn);
        }

        if (window.deletePeriodeFromCloud) {
            try {
                await window.deletePeriodeFromCloud(id, docId, pNum);
            } catch(e) {
                console.warn("Cloud delete periode fout:", e);
            }
        }
    }
};
window.deleteSchool = function(id) { if(confirm("Weet je zeker dat je deze school/locatie wilt verwijderen?")) { scholen = scholen.filter(s => s.id != id); slaDataOp(); if(window.renderBeheerdersTabellen) window.renderBeheerdersTabellen(); if(window.deleteSchoolFromCloud) window.deleteSchoolFromCloud(id); } }
window.deleteMateriaal = async function(id, event) {
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }
    const targetKist = leskisten.find(k => k.id == id || String(k.id) === String(id));
    const kistNaam = targetKist ? targetKist.naam : `Materiaal #${id}`;
    if (!confirm(`Weet je zeker dat je "${kistNaam}" definitief wilt verwijderen?\n\nDit materiaal verdwijnt direct uit het overzicht en kan niet meer gereserveerd worden.`)) {
        return;
    }

    const idStr = String(id);
    const docId = targetKist && targetKist._docId ? targetKist._docId : idStr;

    // 1. Voeg toe aan lokale en cloud tombstones (UITSLUITEND IDs, NOOIT namen)
    if (!verwijderdeMaterialen.includes(idStr)) verwijderdeMaterialen.push(idStr);
    if (docId && !verwijderdeMaterialen.includes(docId)) verwijderdeMaterialen.push(docId);
    localStorage.setItem('ww_verwijderde_materialen_v1', JSON.stringify(verwijderdeMaterialen));

    // 2. Filter direct uit het lokale geheugen
    leskisten = leskisten.filter(k => k && k.id != id && String(k.id) !== idStr && (!docId || k._docId !== docId));
    slaDataOp();

    // 3. Sluit alle eventuele openstaande modals
    if (typeof window.sluitAlleModals === 'function') window.sluitAlleModals();

    // 4. Update direct beide weergaves: beheerdersportaal tabel én reserveringspagina grid
    if (typeof renderBeheerdersTabellen === 'function') renderBeheerdersTabellen();
    if (window.renderReserveringsGrid) window.renderReserveringsGrid();

    // 5. Synchroniseer de verwijderde items lijst naar Firestore
    if (window.syncVerwijderdeItemsToCloud) {
        window.syncVerwijderdeItemsToCloud().catch(console.warn);
    }

    // 6. Verwijder de documenten permanent uit Cloud Firestore
    if (window.deleteMateriaalFromCloud) {
        try {
            await window.deleteMateriaalFromCloud(id, docId, targetKist);
        } catch(e) {
            console.warn("Cloud delete materiaal fout:", e);
        }
    }
};
window.deleteLesidee = function(id) { if(confirm("Weet je zeker dat je dit lesidee wilt verwijderen?")) { lesideeen = lesideeen.filter(i => i.id != id); slaDataOp(); if(document.getElementById('lesideeenContainer')) window.renderLesideeenGrid(); if(window.deleteLesideeFromCloud) window.deleteLesideeFromCloud(id); } }
window.voegBeheerderToe = async function() { const emailInput = document.getElementById('nieuweBeheerderEmail'); const email = emailInput ? emailInput.value.trim().toLowerCase() : ""; if(!email || !email.includes('@')) { alert("⚠️ Vul een geldig e-mailadres in."); return; } if(beheerdersLijst.some(b => b.email === email)) { alert("ℹ Dit e-mailadres is al een beheerder."); emailInput.value = ""; return; } const newData = { id: Date.now(), email: email }; beheerdersLijst.push(newData); slaDataOp(); if(window.renderBeheerdersTabellen) window.renderBeheerdersTabellen(); if(window.saveBeheerderToCloud) { await window.saveBeheerderToCloud(newData); emailInput.value = ""; alert("✅ E-mailadres succesvol toegevoegd als beheerder!"); } else { alert("❌ Kan niet verbinden met de Cloud."); } }
window.verwijderBeheerder = async function(id) { if(confirm("Weet je zeker dat je de beheerdersrechten van dit e-mailadres wilt intrekken?")) { const target = beheerdersLijst.find(b => b.id == id); beheerdersLijst = beheerdersLijst.filter(b => b.id != id); slaDataOp(); if(window.renderBeheerdersTabellen) window.renderBeheerdersTabellen(); if(window.deleteBeheerderFromCloud) await window.deleteBeheerderFromCloud(id, target ? target.email : null); } }

// Open Modals
window.openPeriodeModal = function(id = null) { const form = document.getElementById('periodeForm'); if(form) form.reset(); if(id) { document.getElementById('modalPeriodeTitle').innerText = "Periode Bewerken"; const per = periodes.find(p => p.id == id); if(document.getElementById('editPeriodeId')) document.getElementById('editPeriodeId').value = per.id; if(document.getElementById('periodeNaam')) document.getElementById('periodeNaam').value = per.naam; if(document.getElementById('periodeStart')) document.getElementById('periodeStart').value = per.start; if(document.getElementById('periodeEind')) document.getElementById('periodeEind').value = per.eind; } else { document.getElementById('modalPeriodeTitle').innerText = "Nieuwe Periode Aanmaken"; if(document.getElementById('editPeriodeId')) document.getElementById('editPeriodeId').value = ""; } const m = document.getElementById('periodeModal'); if(m) m.style.display = 'flex'; }
window.openSchoolModal = function(id = null) { const form = document.getElementById('schoolForm'); if(form) form.reset(); if(id) { document.getElementById('modalSchoolTitle').innerText = "School/Locatie Bewerken"; const sch = scholen.find(s => s.id == id); if(document.getElementById('editSchoolId')) document.getElementById('editSchoolId').value = sch.id; if(document.getElementById('schoolNaam')) document.getElementById('schoolNaam').value = sch.naam; } else { document.getElementById('modalSchoolTitle').innerText = "Nieuwe School/Locatie Aanmaken"; if(document.getElementById('editSchoolId')) document.getElementById('editSchoolId').value = ""; } const m = document.getElementById('schoolModal'); if(m) m.style.display = 'flex'; }
window.openStoringModal = function() { const form = document.getElementById('storingForm'); if(form) form.reset(); if(document.getElementById('storingFotoPreview')) document.getElementById('storingFotoPreview').innerHTML = ''; if(document.getElementById('storingFotoData')) document.getElementById('storingFotoData').value = ''; const select = document.getElementById('storingKist'); if(select) { select.innerHTML = '<option value="" disabled selected>-- Selecteer een leskist --</option>'; leskisten.forEach(k => select.innerHTML += `<option value="${k.naam}">${k.naam}</option>`); } const m = document.getElementById('storingModal'); if(m) m.style.display = 'flex'; }
window.updateMateriaalAfbeeldingPreview = function(src) {
    const preview = document.getElementById('imagePreview');
    if (!preview) return;
    const val = (src || '').trim();
    if (!val) {
        preview.innerHTML = '';
        return;
    }
    preview.innerHTML = `
        <div style="position: relative; display: inline-block; width: 100%; max-width: 320px;">
            <img src="${val}" style="width: 100%; max-height: 200px; object-fit: cover; border-radius: 8px; border: 1.5px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.08);" onerror="this.onerror=null; this.src='${defaultImg}';">
            <button type="button" onclick="window.resetMateriaalAfbeelding()" style="position: absolute; top: 6px; right: 6px; background: rgba(220,38,38,0.9); color: white; border: none; border-radius: 50%; width: 26px; height: 26px; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 4px rgba(0,0,0,0.2);" title="Verwijder afbeelding">&times;</button>
        </div>
    `;
};

window.resetMateriaalAfbeelding = function() {
    const input = document.getElementById('editAfbeelding');
    if (input) input.value = '';
    const fileInput = document.getElementById('editAfbeeldingFile');
    if (fileInput) fileInput.value = '';
    const preview = document.getElementById('imagePreview');
    if (preview) preview.innerHTML = '';
};

window.handleMateriaalAfbeeldingUpload = async function(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    
    const preview = document.getElementById('imagePreview');
    if (preview) {
        preview.innerHTML = `<div style="font-size: 13px; color: #64748b; padding: 10px 0;">⏳ Afbeelding verwerken en optimaliseren...</div>`;
    }

    try {
        const compressedDataUrl = await window.compressImage(file, 800, 600, 0.78);
        const input = document.getElementById('editAfbeelding');
        if (input) input.value = compressedDataUrl;
        window.updateMateriaalAfbeeldingPreview(compressedDataUrl);
    } catch(err) {
        console.warn("Fout bij optimaliseren afbeelding:", err);
        const reader = new FileReader();
        reader.onload = (e) => {
            const input = document.getElementById('editAfbeelding');
            if (input) input.value = e.target.result;
            window.updateMateriaalAfbeeldingPreview(e.target.result);
        };
        reader.readAsDataURL(file);
    }
};

window.handlePdfUpload = function(event) {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    Array.from(files).forEach(file => {
        const reader = new FileReader();
        const fileSizeStr = file.size > 1024 * 1024 
            ? (file.size / (1024 * 1024)).toFixed(1) + ' MB' 
            : Math.max(1, Math.round(file.size / 1024)) + ' KB';
        const fileId = 'pdf_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
        
        reader.onload = async (e) => {
            const dataUrl = e.target.result;
            // Sla direct op in IndexedDB (geen 5MB quota limiet)
            await AttachmentStore.setFile(fileId, {
                fileId: fileId,
                naam: file.name,
                type: file.type || 'application/pdf',
                grootte: fileSizeStr,
                data: dataUrl
            });

            currentPdfs.push({
                fileId: fileId,
                naam: file.name,
                type: file.type || 'application/pdf',
                grootte: fileSizeStr,
                data: dataUrl
            });
            window.updatePdfPreview();
        };
        reader.readAsDataURL(file);
    });
    event.target.value = '';
};

window.viewOrDownloadPdf = async function(fileId, idx = -1, kistId = null) {
    let pdfObj = null;
    if (idx >= 0 && currentPdfs && currentPdfs[idx]) {
        pdfObj = currentPdfs[idx];
    } else if (kistId) {
        const kist = leskisten.find(k => k.id == kistId);
        if (kist && kist.pdfs) {
            pdfObj = kist.pdfs.find(p => (fileId && p.fileId === fileId) || (fileId && p.naam === fileId));
            if (!pdfObj && idx >= 0 && kist.pdfs[idx]) pdfObj = kist.pdfs[idx];
            if (!pdfObj && kist.pdfs.length === 1) pdfObj = kist.pdfs[0];
        }
    }
    
    let dataUrl = (pdfObj && pdfObj.data) ? pdfObj.data : null;
    const targetId = fileId || (pdfObj && pdfObj.fileId);
    
    // 1. Probeer IndexedDB
    if (!dataUrl && targetId) {
        dataUrl = await AttachmentStore.getFile(targetId);
        if (dataUrl && pdfObj) pdfObj.data = dataUrl;
    }
    
    // 2. Probeer Cloud Chunks
    if (!dataUrl && targetId) {
        const chunks = (pdfObj && pdfObj.totalChunks) ? pdfObj.totalChunks : 1;
        dataUrl = await loadFileFromCloudChunks(targetId, chunks);
        if (dataUrl) {
            if (pdfObj) pdfObj.data = dataUrl;
            await AttachmentStore.setFile(targetId, { ...(pdfObj || {}), data: dataUrl });
        }
    }
    
    if (dataUrl) {
        try {
            const arr = dataUrl.split(',');
            const mime = (arr[0].match(/:(.*?);/) || [])[1] || 'application/pdf';
            const bstr = atob(arr[1]);
            let n = bstr.length;
            const u8arr = new Uint8Array(n);
            while(n--) {
                u8arr[n] = bstr.charCodeAt(n);
            }
            const blob = new Blob([u8arr], {type: mime});
            const blobUrl = URL.createObjectURL(blob);
            const w = window.open(blobUrl, '_blank');
            if (!w) {
                const a = document.createElement('a');
                a.href = blobUrl;
                a.download = pdfObj ? pdfObj.naam : 'leskaart.pdf';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
            }
        } catch(blobErr) {
            const win = window.open();
            if (win) {
                win.document.write(`<iframe src="${dataUrl}" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>`);
                win.document.title = (pdfObj ? pdfObj.naam : "Leskaart Bijlage");
            } else {
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = pdfObj ? pdfObj.naam : 'leskaart.pdf';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
            }
        }
    } else {
        alert("⚠️ Het document kon niet direct worden geladen. Controleer of het bestand correct is toegevoegd.");
    }
};

window.updatePdfPreview = function() {
    const container = document.getElementById('pdfPreviewContainer');
    if (!container) return;

    if (!currentPdfs || currentPdfs.length === 0) {
        container.innerHTML = `<div style="font-size: 12px; color: #94a3b8; font-style: italic; padding: 6px 0;">Nog geen leskaarten of bijlagen toegevoegd.</div>`;
        return;
    }

    container.innerHTML = currentPdfs.map((pdf, idx) => `
        <div class="pdf-preview-item" style="display: flex; align-items: center; justify-content: space-between; background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 8px; padding: 8px 12px; gap: 10px;">
            <div style="display: flex; align-items: center; gap: 8px; overflow: hidden; min-width: 0;">
                <span style="font-size: 20px; flex-shrink: 0;">📄</span>
                <div style="min-width: 0; overflow: hidden;">
                    <a href="javascript:void(0)" onclick="window.viewOrDownloadPdf('${pdf.fileId || ''}', ${idx})" style="font-size: 13px; font-weight: 700; color: #1e293b; text-decoration: none; display: block; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;" title="Klik om te bekijken/downloaden">
                        ${pdf.naam}
                    </a>
                    <span style="font-size: 11px; color: #64748b;">${pdf.grootte || 'Bijlage'}</span>
                </div>
            </div>
            <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
                <button type="button" onclick="window.viewOrDownloadPdf('${pdf.fileId || ''}', ${idx})" class="btn-pdf-view" style="padding: 4px 10px; font-size: 12px; border-radius: 6px; background: #e0f2fe; color: #0369a1; border: 1px solid #bae6fd; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;">
                    👁️ Bekijk
                </button>
                <button type="button" onclick="window.removePdfFile(${idx})" style="background: rgba(239, 68, 68, 0.1); color: #dc2626; border: 1px solid rgba(239, 68, 68, 0.2); border-radius: 6px; padding: 4px 8px; font-size: 12px; cursor: pointer;" title="Verwijder bijlage">
                    🗑️
                </button>
            </div>
        </div>
    `).join('');
};

window.removePdfFile = function(idx) {
    if (idx >= 0 && idx < currentPdfs.length) {
        const removed = currentPdfs.splice(idx, 1)[0];
        if (removed && removed.fileId) {
            AttachmentStore.removeFile(removed.fileId);
        }
        window.updatePdfPreview();
    }
};

window.handleStoringFotoUpload = function(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        const hidden = document.getElementById('storingFotoData');
        if (hidden) hidden.value = e.target.result;
        const preview = document.getElementById('storingFotoPreview');
        if (preview) preview.innerHTML = `<img src="${e.target.result}" style="width: 100%; max-height: 150px; object-fit: cover; border-radius: 6px;">`;
    };
    reader.readAsDataURL(file);
};

let currentGalerijFotos = [];

window.renderGalerijPreview = function() {
    const container = document.getElementById('galerijPreviewContainer');
    if (!container) return;
    if (!currentGalerijFotos || currentGalerijFotos.length === 0) {
        container.innerHTML = '<span style="font-size: 12px; color: #94a3b8; font-style: italic; grid-column: 1 / -1;">Nog geen extra praktijkfoto\'s toegevoegd.</span>';
        return;
    }
    container.innerHTML = currentGalerijFotos.map((src, idx) => `
        <div class="admin-galerij-item">
            <img src="${escapeHtml(src)}" alt="Foto ${idx + 1}">
            <button type="button" class="btn-remove-galerij" onclick="window.removeGalerijFoto(${idx})" title="Verwijder foto">✕</button>
        </div>
    `).join('');
};

window.handleGalerijUpload = async function(event) {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        try {
            let dataUrl = await new Promise((resolve) => {
                const r = new FileReader();
                r.onload = e => resolve(e.target.result);
                r.readAsDataURL(file);
            });
            if (typeof window.compressImage === 'function') {
                dataUrl = await window.compressImage(dataUrl, 800, 600, 0.75);
            }
            currentGalerijFotos.push(dataUrl);
        } catch(err) {
            console.error("Fout bij foto upload:", err);
        }
    }
    event.target.value = '';
    window.renderGalerijPreview();
};

window.addGalerijUrl = function() {
    const input = document.getElementById('editGalerijUrlInput');
    if (!input) return;
    const val = input.value.trim();
    if (!val) return;
    currentGalerijFotos.push(val);
    input.value = '';
    window.renderGalerijPreview();
};

window.removeGalerijFoto = function(idx) {
    currentGalerijFotos.splice(idx, 1);
    window.renderGalerijPreview();
};

window.openMateriaalModal = function(id = null) { 
    const form = document.getElementById('editLeskistForm'); 
    if(form) form.reset(); 
    const afbFile = document.getElementById('editAfbeeldingFile'); 
    if(afbFile) afbFile.value = ""; 
    const editPdfFiles = document.getElementById('editPdfFiles'); 
    if(editPdfFiles) editPdfFiles.value = ""; 

    if(id) { 
        document.getElementById('modalMateriaalTitle').innerText = "Materiaal Bewerken"; 
        const kist = leskisten.find(k => k.id == id); 
        if (kist) {
            if(document.getElementById('editKistId')) document.getElementById('editKistId').value = kist.id; 
            const afbVal = (kist.afbeelding && kist.afbeelding !== defaultImg) ? kist.afbeelding : '';
            if(document.getElementById('editAfbeelding')) document.getElementById('editAfbeelding').value = afbVal; 
            let imgSource = kist.afbeelding && kist.afbeelding.startsWith('data:image') ? kist.afbeelding : (kist.afbeelding || defaultImg); 
            if(window.updateMateriaalAfbeeldingPreview) window.updateMateriaalAfbeeldingPreview(imgSource);
            if(document.getElementById('editNaam')) document.getElementById('editNaam').value = kist.naam || ""; 
            if(document.getElementById('editTag')) document.getElementById('editTag').value = kist.tag || ""; 
            if(document.getElementById('editDoelgroep')) document.getElementById('editDoelgroep').value = kist.doelgroep || ""; 
            if(document.getElementById('editKerndoelen')) document.getElementById('editKerndoelen').value = kist.kerndoelen || ""; 
            if(document.getElementById('editBeschrijving')) document.getElementById('editBeschrijving').value = kist.beschrijving || ""; 
            if(document.getElementById('editInhoud')) document.getElementById('editInhoud').value = kist.inhoud || ""; 
            if(document.getElementById('editVideo')) document.getElementById('editVideo').value = kist.videoUrl || ""; 
            if(document.getElementById('editExterneLink')) document.getElementById('editExterneLink').value = kist.externeLink || ""; 
            if(document.getElementById('editExterneLinkTitel')) document.getElementById('editExterneLinkTitel').value = kist.externeLinkTitel || ""; 
            if(document.getElementById('editBeschikbaar')) document.getElementById('editBeschikbaar').checked = kist.beschikbaar !== false; 
            currentPdfs = (kist.pdfs && Array.isArray(kist.pdfs)) ? JSON.parse(JSON.stringify(kist.pdfs)) : []; 
            currentGalerijFotos = (kist.galerij && Array.isArray(kist.galerij)) ? [...kist.galerij] : [];

            // Laad eventuele ontbrekende bestandsdata asynchroon uit IndexedDB
            currentPdfs.forEach(p => {
                if (!p.data && p.fileId) {
                    AttachmentStore.getFile(p.fileId).then(d => {
                        if (d) {
                            p.data = d;
                            if (kist && kist.pdfs) {
                                const matched = kist.pdfs.find(kp => kp.fileId === p.fileId || kp.naam === p.naam);
                                if (matched) matched.data = d;
                            }
                            window.updatePdfPreview();
                        }
                    });
                }
            });
        }
    } else { 
        document.getElementById('modalMateriaalTitle').innerText = "Nieuw Materiaal Toevoegen"; 
        if(document.getElementById('editKistId')) document.getElementById('editKistId').value = ""; 
        if(document.getElementById('editAfbeelding')) document.getElementById('editAfbeelding').value = ""; 
        if(document.getElementById('imagePreview')) document.getElementById('imagePreview').innerHTML = ""; 
        if(document.getElementById('editExterneLink')) document.getElementById('editExterneLink').value = ""; 
        if(document.getElementById('editExterneLinkTitel')) document.getElementById('editExterneLinkTitel').value = ""; 
        if(document.getElementById('editBeschikbaar')) document.getElementById('editBeschikbaar').checked = true; 
        currentPdfs = []; 
        currentGalerijFotos = [];
    } 

    if(window.updatePdfPreview) window.updatePdfPreview(); 
    if(window.renderGalerijPreview) window.renderGalerijPreview();
    const submitBtn = form ? form.querySelector('button[type="submit"]') : null;
    if (submitBtn) { submitBtn.innerText = "Opslaan"; submitBtn.disabled = false; }
    const delBtn = document.getElementById('btnDeleteKistFromModal');
    if (delBtn) delBtn.style.display = id ? 'flex' : 'none';
    const m = document.getElementById('editLeskistModal'); 
    if(m) m.style.display = 'flex'; 
};
let currentLesideeFiles = [];

window.handleLesideeFilesUpload = function(event) {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    Array.from(files).forEach(file => {
        const reader = new FileReader();
        const fileSizeStr = file.size > 1024 * 1024 
            ? (file.size / (1024 * 1024)).toFixed(1) + ' MB' 
            : Math.max(1, Math.round(file.size / 1024)) + ' KB';
        
        reader.onload = (e) => {
            currentLesideeFiles.push({
                naam: file.name,
                type: file.type || 'application/octet-stream',
                grootte: fileSizeStr,
                data: e.target.result
            });
            window.updateLesideeFilesPreview();
        };
        reader.readAsDataURL(file);
    });
    event.target.value = '';
};

window.updateLesideeFilesPreview = function() {
    const container = document.getElementById('lesideeFilesPreviewContainer');
    if (!container) return;
    if (!currentLesideeFiles || currentLesideeFiles.length === 0) {
        container.innerHTML = `<div style="font-size: 12.5px; color: var(--slate-400); font-style: italic; padding: 6px 0;">Geen bestanden of werkbladen gekoppeld aan deze les.</div>`;
        return;
    }
    container.innerHTML = currentLesideeFiles.map((f, idx) => `
        <div class="les-file-preview-item">
            <div class="les-file-preview-name">
                <span style="font-size: 16px;">📄</span>
                <strong style="color: var(--slate-900);">${f.naam}</strong>
                <span style="font-size: 11px; color: var(--slate-400);">(${f.grootte || 'Bijlage'})</span>
            </div>
            <button type="button" class="btn-remove-file" onclick="window.removeLesideeFile(${idx})" title="Verwijder bestand">🗑️</button>
        </div>
    `).join('');
};

window.removeLesideeFile = function(idx) {
    if (idx >= 0 && idx < currentLesideeFiles.length) {
        currentLesideeFiles.splice(idx, 1);
        window.updateLesideeFilesPreview();
    }
};

window.openLesideeModal = function(id = null) {
    const form = document.getElementById('editLesideeForm');
    if (!form) return;
    form.reset();

    // Vul dropdown met actieve leskisten
    const kistSelect = document.getElementById('editLesideeKistSelect');
    if (kistSelect) {
        kistSelect.innerHTML = '<option value="">-- Geen specifieke kist --</option>' + 
            leskisten.map(k => `<option value="${k.id}">${k.naam}</option>`).join('');
    }

    if (id) {
        document.getElementById('modalLesideeTitle').innerText = "Lesidee & Lesbrief Bewerken";
        const idee = lesideeen.find(i => i.id == id);
        if (!idee) return;

        const lb = idee.lesbrief || {};
        const dg = lb.dgDoelen || {};
        const diff = lb.differentiatie || {};

        if (document.getElementById('editLesideeId')) document.getElementById('editLesideeId').value = idee.id;
        if (document.getElementById('editLesideeTitel')) document.getElementById('editLesideeTitel').value = idee.titel || "";
        if (document.getElementById('editLesideeCategorie')) document.getElementById('editLesideeCategorie').value = idee.categorie || "";
        if (kistSelect && idee.kistId) kistSelect.value = idee.kistId;
        if (document.getElementById('editLesideeDoelgroep')) document.getElementById('editLesideeDoelgroep').value = idee.doelgroep || idee.bouw || "Groep 5-6 (Midden/Bovenbouw)";
        if (document.getElementById('editLesideeMoeilijkheid')) document.getElementById('editLesideeMoeilijkheid').value = idee.moeilijkheid || "Gemiddeld ⭐⭐";
        if (document.getElementById('editLesideeBeschrijving')) document.getElementById('editLesideeBeschrijving').value = idee.beschrijving || "";
        if (document.getElementById('editLesideeLink')) document.getElementById('editLesideeLink').value = idee.link || "";

        // DG doelen
        if (document.getElementById('editLesideeDgDomein')) document.getElementById('editLesideeDgDomein').value = dg.domein || "";
        if (document.getElementById('editLesideeDgKerndoelen')) {
            document.getElementById('editLesideeDgKerndoelen').value = Array.isArray(dg.kerndoelenWonderwijs) ? dg.kerndoelenWonderwijs.join('\n') : (dg.kerndoelenWonderwijs || "");
        }
        if (document.getElementById('editLesideeDgLeerlingDoelen')) document.getElementById('editLesideeDgLeerlingDoelen').value = dg.leerlingDoelen || lb.doelen || "";

        // Tijd & materialen
        if (document.getElementById('editLesideeTijd')) document.getElementById('editLesideeTijd').value = lb.tijd || "60 min";
        if (document.getElementById('editLesideeOrganisatie')) document.getElementById('editLesideeOrganisatie').value = lb.organisatie || "In tweetallen";
        if (document.getElementById('editLesideeKistMateriaal')) document.getElementById('editLesideeKistMateriaal').value = lb.kistMateriaal || "";
        if (document.getElementById('editLesideeKlasMateriaal')) document.getElementById('editLesideeKlasMateriaal').value = lb.klasMateriaal || "";
        if (document.getElementById('editLesideeVoorbereiding')) document.getElementById('editLesideeVoorbereiding').value = lb.voorbereiding || "";

        // Fasen
        if (document.getElementById('editLesideeInleiding')) document.getElementById('editLesideeInleiding').value = lb.inleiding || "";
        if (document.getElementById('editLesideeKern')) document.getElementById('editLesideeKern').value = lb.kern || "";
        if (document.getElementById('editLesideeAfsluiting')) document.getElementById('editLesideeAfsluiting').value = lb.afsluiting || "";

        // Differentiatie
        if (document.getElementById('editLesideeDiffUitdaging')) document.getElementById('editLesideeDiffUitdaging').value = diff.uitdaging || "";
        if (document.getElementById('editLesideeDiffOndersteuning')) document.getElementById('editLesideeDiffOndersteuning').value = diff.ondersteuning || lb.tips || "";

        // Bestanden
        currentLesideeFiles = (idee.bestanden && Array.isArray(idee.bestanden)) ? JSON.parse(JSON.stringify(idee.bestanden)) : [];
    } else {
        document.getElementById('modalLesideeTitle').innerText = "Nieuw Lesidee Toevoegen";
        if (document.getElementById('editLesideeId')) document.getElementById('editLesideeId').value = "";
        currentLesideeFiles = [];
    }

    window.updateLesideeFilesPreview();
    const m = document.getElementById('editLesideeModal');
    if (m) m.style.display = 'flex';
};

// ==========================================
// LEERLIJNEN VOORTGANG & CLOUD SYNCHRONISATIE
// ==========================================
document.addEventListener('change', (e) => { 
    if (e.target.type === 'checkbox' && e.target.id && e.target.id.startsWith('check-domein')) { 
        let checkboxStates = {};
        try {
            const raw = localStorage.getItem('ww_vinkjes');
            if (raw) checkboxStates = JSON.parse(raw) || {};
        } catch(err) {
            checkboxStates = {};
        }

        checkboxStates[e.target.id] = e.target.checked; 
        const strState = JSON.stringify(checkboxStates); 
        localStorage.setItem('ww_vinkjes', strState); 
        
        let huidigeEmail = localStorage.getItem('ww_huidige_email'); 
        if(huidigeEmail && typeof window.saveVoortgangToCloud === 'function') {
            window.saveVoortgangToCloud(huidigeEmail, strState); 
        }

        // Visuele feedback op de leerlijnen pagina
        const syncBadge = document.getElementById('cloudSyncStatusPill');
        if (syncBadge) {
            syncBadge.innerHTML = '☁️ <span style="color:#15803d; font-weight:700;">Opgeslagen in cloud</span>';
            clearTimeout(window._syncPillTimer);
            window._syncPillTimer = setTimeout(() => {
                syncBadge.innerHTML = '☁️ Automatisch gesynchroniseerd met jouw account';
            }, 2500);
        }
    } 
});

window.reproduceerVinkjes = function() { 
    let savedChecks = {}; 
    try {
        const raw = localStorage.getItem('ww_vinkjes');
        if (raw) savedChecks = JSON.parse(raw) || {};
    } catch(e) { savedChecks = {}; }

    document.querySelectorAll('input[type="checkbox"]').forEach(cb => { 
        if (cb.id && cb.id.startsWith('check-domein')) {
            cb.checked = !!savedChecks[cb.id];
        }
    }); 
    document.querySelectorAll('.domain-card').forEach(card => { 
        if (typeof updateVoortgang === "function") {
            updateVoortgang(card.id);
        }
    }); 
};

// ==========================================
// FEEDBACKFORMULIER CONFIGURATIE & BEHEER
// ==========================================

window.renderFeedbackConfigTab = function() {
    if (!feedbackConfig) feedbackConfig = defaultFeedbackConfig;
    if (!feedbackConfig.secties) feedbackConfig.secties = defaultFeedbackConfig.secties;
    if (!feedbackConfig.extraVragen) feedbackConfig.extraVragen = [];

    // Blok 1: Algemene Titels & Teksten
    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val !== undefined ? val : ''; };
    const setCheck = (id, val) => { const el = document.getElementById(id); if (el) el.checked = !!val; };

    setVal('cfgFormTitel', feedbackConfig.titel || defaultFeedbackConfig.titel);
    setVal('cfgFormOndertitel', feedbackConfig.ondertitel || defaultFeedbackConfig.ondertitel);
    setVal('cfgBedankTitel', feedbackConfig.bedankTitel || defaultFeedbackConfig.bedankTitel);
    setVal('cfgBedankTekst', feedbackConfig.bedankTekst || defaultFeedbackConfig.bedankTekst);

    const s = feedbackConfig.secties;

    // Vraag 1: Sterren
    const sterrenSec = s.sterren || defaultFeedbackConfig.secties.sterren;
    setCheck('cfgSecSterrenActief', sterrenSec.actief !== false);
    setVal('cfgSecSterrenTitel', sterrenSec.titel || defaultFeedbackConfig.secties.sterren.titel);
    setVal('cfgSecSterrenToelichting', sterrenSec.toelichting || defaultFeedbackConfig.secties.sterren.toelichting);

    // Vraag 2: Enthousiasme
    const enthSec = s.enthousiasme || defaultFeedbackConfig.secties.enthousiasme;
    setCheck('cfgSecEnthousiasmeActief', enthSec.actief !== false);
    setVal('cfgSecEnthousiasmeTitel', enthSec.titel || defaultFeedbackConfig.secties.enthousiasme.titel);
    setVal('cfgSecEnthousiasmeToelichting', enthSec.toelichting || defaultFeedbackConfig.secties.enthousiasme.toelichting);
    setVal('cfgSecEnthousiasmeOpties', Array.isArray(enthSec.opties) ? enthSec.opties.join(', ') : (enthSec.opties || defaultFeedbackConfig.secties.enthousiasme.opties.join(', ')));

    // Vraag 3: Compleetheid
    const complSec = s.compleetheid || defaultFeedbackConfig.secties.compleetheid;
    setCheck('cfgSecCompleetheidActief', complSec.actief !== false);
    setVal('cfgSecCompleetheidLabel', complSec.label || defaultFeedbackConfig.secties.compleetheid.label);
    setVal('cfgSecCompleetheidOpties', Array.isArray(complSec.opties) ? complSec.opties.join(', ') : (complSec.opties || defaultFeedbackConfig.secties.compleetheid.opties.join(', ')));

    // Vraag 4: Toelichting
    const toelSec = s.toelichting || defaultFeedbackConfig.secties.toelichting;
    setCheck('cfgSecToelichtingActief', toelSec.actief !== false);
    setVal('cfgSecToelichtingLabel', toelSec.label || defaultFeedbackConfig.secties.toelichting.label);
    setVal('cfgSecToelichtingPlaceholder', toelSec.placeholder || defaultFeedbackConfig.secties.toelichting.placeholder);

    // Vraag 5: DG Doelen
    const dgSec = s.dgDoelen || defaultFeedbackConfig.secties.dgDoelen;
    setCheck('cfgSecDgActief', dgSec.actief !== false);
    setVal('cfgSecDgTitel', dgSec.titel || defaultFeedbackConfig.secties.dgDoelen.titel);
    setVal('cfgSecDgToelichting', dgSec.toelichting || defaultFeedbackConfig.secties.dgDoelen.toelichting);
    setVal('cfgSecDgOpdrachtLabel', dgSec.opdrachtLabel || defaultFeedbackConfig.secties.dgDoelen.opdrachtLabel);
    setVal('cfgSecDgOpdrachtPlaceholder', dgSec.opdrachtPlaceholder || defaultFeedbackConfig.secties.dgDoelen.opdrachtPlaceholder);

    // Vraag 6: Foto's
    const fotosSec = s.fotos || defaultFeedbackConfig.secties.fotos;
    setCheck('cfgSecFotosActief', fotosSec.actief !== false);
    setVal('cfgSecFotosTitel', fotosSec.titel || defaultFeedbackConfig.secties.fotos.titel);
    setVal('cfgSecFotosToelichting', fotosSec.toelichting || defaultFeedbackConfig.secties.fotos.toelichting);
    setVal('cfgSecFotosAvg', fotosSec.avg || defaultFeedbackConfig.secties.fotos.avg);

    // Vraag 7: OneDrive / SharePoint
    const odSec = s.onedrive || defaultFeedbackConfig.secties.onedrive;
    setCheck('cfgSecOnedriveActief', odSec.actief !== false);
    setVal('cfgSecOnedriveLabel', odSec.label || defaultFeedbackConfig.secties.onedrive.label);

    // Vraag 8: Quote
    const quoteSec = s.quote || defaultFeedbackConfig.secties.quote;
    setCheck('cfgSecQuoteActief', quoteSec.actief !== false);
    setVal('cfgSecQuoteLabel', quoteSec.label || defaultFeedbackConfig.secties.quote.label);
    setVal('cfgSecQuotePlaceholder', quoteSec.placeholder || defaultFeedbackConfig.secties.quote.placeholder);

    // Render sublijsten
    window.renderConfigDgDomeinen();
    window.renderConfigExtraVragen();
};

window.renderConfigDgDomeinen = function() {
    const container = document.getElementById('cfgDgDomeinenContainer');
    if (!container) return;

    if (!feedbackConfig.secties.dgDoelen.domeinen) {
        feedbackConfig.secties.dgDoelen.domeinen = defaultFeedbackConfig.secties.dgDoelen.domeinen;
    }
    const domeinen = feedbackConfig.secties.dgDoelen.domeinen;

    container.innerHTML = domeinen.map((d, idx) => `
        <div class="dg-domain-item-row">
            <span style="font-size: 18px; width: 24px; text-align: center;">${d.icoon || '🎯'}</span>
            <input type="text" id="cfgDgTitel_${idx}" value="${(d.titel || '').replace(/"/g, '&quot;')}" placeholder="Domeintitel..." style="max-width: 200px; font-weight: 700;">
            <input type="text" id="cfgDgSub_${idx}" value="${(d.sub || '').replace(/"/g, '&quot;')}" placeholder="Toelichting van het domein...">
            <button type="button" class="btn-icon-action danger" onclick="window.deleteDgDomainRow(${idx})" title="Domein verwijderen">🗑️</button>
        </div>
    `).join('');
};

window.addDgDomainRow = function() {
    if (!feedbackConfig.secties.dgDoelen.domeinen) feedbackConfig.secties.dgDoelen.domeinen = [];
    feedbackConfig.secties.dgDoelen.domeinen.push({
        icoon: "💡",
        titel: "Nieuw Domein",
        sub: "Beschrijf hier de vaardigheden die binnen dit domein vallen."
    });
    window.renderConfigDgDomeinen();
};

window.deleteDgDomainRow = function(idx) {
    if (feedbackConfig.secties.dgDoelen.domeinen && feedbackConfig.secties.dgDoelen.domeinen.length > 0) {
        feedbackConfig.secties.dgDoelen.domeinen.splice(idx, 1);
        window.renderConfigDgDomeinen();
    }
};

window.renderConfigExtraVragen = function() {
    const container = document.getElementById('cfgExtraVragenLijst');
    if (!container) return;

    const vragen = feedbackConfig.extraVragen || [];
    if (vragen.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 30px 20px; background: #f8fafc; border: 1.5px dashed #cbd5e1; border-radius: 14px; color: #64748b;">
                <span style="font-size: 28px; display: block; margin-bottom: 6px;">📋</span>
                <strong style="color: #334155; font-size: 14px;">Nog geen aanvullende vragen toegevoegd</strong>
                <p style="margin: 4px 0 14px 0; font-size: 12.5px;">Wil je een extra vraag stellen over bijvoorbeeld een specifiek vakgebied, aanbevelingen of leerlingreacties?</p>
                <button type="button" class="btn-green-action" onclick="window.openExtraVraagModal()" style="font-size: 12.5px; padding: 7px 16px;">
                    <span>➕</span> Voeg eerste vraag toe
                </button>
            </div>
        `;
        return;
    }

    const typeLabels = {
        'tekst': 'Korte open tekst',
        'textarea': 'Uitgebreide open tekst',
        'radio': 'Meerkeuze (1 keuze)',
        'checkbox': 'Selectievakjes',
        'sterren': '1-5 Sterren',
        'janee': 'Ja / Nee'
    };

    container.innerHTML = vragen.map((v, idx) => `
        <div class="custom-question-card">
            <div style="flex: 1;">
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px; flex-wrap: wrap;">
                    <strong style="font-size: 14px; color: #0f172a;">${v.vraag}</strong>
                    <span class="badge-question-type">${typeLabels[v.type] || v.type}</span>
                    ${v.verplicht ? '<span class="badge-required">Verplicht</span>' : ''}
                </div>
                ${v.toelichting ? `<p style="margin: 0; font-size: 12.5px; color: #64748b;">${v.toelichting}</p>` : ''}
                ${(v.type === 'radio' || v.type === 'checkbox') && v.opties ? `
                    <div style="margin-top: 6px; font-size: 11.5px; color: #475569;">
                        <strong>Opties:</strong> ${Array.isArray(v.opties) ? v.opties.join(' • ') : v.opties}
                    </div>
                ` : ''}
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
                ${idx > 0 ? `<button type="button" class="btn-icon-action" onclick="window.moveExtraVraag(${v.id}, -1)" title="Omhoog verplaatsen">⬆️</button>` : ''}
                ${idx < vragen.length - 1 ? `<button type="button" class="btn-icon-action" onclick="window.moveExtraVraag(${v.id}, 1)" title="Omlaag verplaatsen">⬇️</button>` : ''}
                <button type="button" class="btn-icon-action" onclick="window.openExtraVraagModal(${v.id})" title="Vraag bewerken">✏️</button>
                <button type="button" class="btn-icon-action danger" onclick="window.deleteExtraVraag(${v.id})" title="Vraag verwijderen">🗑️</button>
            </div>
        </div>
    `).join('');
};

window.openExtraVraagModal = function(id = null) {
    const form = document.getElementById('extraVraagForm');
    if (!form) return;
    form.reset();

    const titleEl = document.getElementById('modalExtraVraagTitle');
    const idInput = document.getElementById('editExtraVraagId');
    const titelInput = document.getElementById('extraVraagTitel');
    const toelichtingInput = document.getElementById('extraVraagToelichting');
    const typeSelect = document.getElementById('extraVraagType');
    const optiesInput = document.getElementById('extraVraagOpties');
    const verplichtCb = document.getElementById('extraVraagVerplicht');

    if (id) {
        if (titleEl) titleEl.innerText = "✏️ Vraag bewerken";
        const v = (feedbackConfig.extraVragen || []).find(x => x.id == id);
        if (v) {
            if (idInput) idInput.value = v.id;
            if (titelInput) titelInput.value = v.vraag || '';
            if (toelichtingInput) toelichtingInput.value = v.toelichting || '';
            if (typeSelect) typeSelect.value = v.type || 'tekst';
            if (optiesInput) optiesInput.value = Array.isArray(v.opties) ? v.opties.join(', ') : (v.opties || '');
            if (verplichtCb) verplichtCb.checked = !!v.verplicht;
        }
    } else {
        if (titleEl) titleEl.innerText = "➕ Aanvullende Vraag toevoegen";
        if (idInput) idInput.value = "";
        if (typeSelect) typeSelect.value = "tekst";
        if (verplichtCb) verplichtCb.checked = false;
    }

    window.toggleExtraVraagOptiesVeld();
    const modal = document.getElementById('extraVraagModal');
    if (modal) modal.style.display = 'flex';
};

window.toggleExtraVraagOptiesVeld = function() {
    const type = document.getElementById('extraVraagType') ? document.getElementById('extraVraagType').value : 'tekst';
    const optiesGroep = document.getElementById('extraVraagOptiesGroep');
    if (optiesGroep) {
        optiesGroep.style.display = (type === 'radio' || type === 'checkbox') ? 'block' : 'none';
    }
};

window.saveExtraVraag = function(e) {
    if (e && e.preventDefault) e.preventDefault();

    const rawId = document.getElementById('editExtraVraagId') ? document.getElementById('editExtraVraagId').value : '';
    const vraagId = rawId ? parseInt(rawId) : Date.now();
    const titel = (document.getElementById('extraVraagTitel') ? document.getElementById('extraVraagTitel').value : '').trim();
    const toelichting = (document.getElementById('extraVraagToelichting') ? document.getElementById('extraVraagToelichting').value : '').trim();
    const type = document.getElementById('extraVraagType') ? document.getElementById('extraVraagType').value : 'tekst';
    const rawOpties = document.getElementById('extraVraagOpties') ? document.getElementById('extraVraagOpties').value : '';
    const verplicht = document.getElementById('extraVraagVerplicht') ? document.getElementById('extraVraagVerplicht').checked : false;

    if (!titel) {
        alert("⚠️ Vul alstublieft een vraagstelling in.");
        return;
    }

    let parsedOpties = [];
    if (type === 'radio' || type === 'checkbox') {
        parsedOpties = rawOpties.split(',').map(s => s.trim()).filter(s => s.length > 0);
        if (parsedOpties.length === 0) {
            parsedOpties = ["Optie 1", "Optie 2"];
        }
    }

    if (!feedbackConfig.extraVragen) feedbackConfig.extraVragen = [];

    const existingIdx = feedbackConfig.extraVragen.findIndex(v => v.id == vraagId);
    const questionObj = {
        id: vraagId,
        vraag: titel,
        toelichting: toelichting,
        type: type,
        opties: parsedOpties,
        verplicht: verplicht
    };

    if (existingIdx > -1) {
        feedbackConfig.extraVragen[existingIdx] = questionObj;
    } else {
        feedbackConfig.extraVragen.push(questionObj);
    }

    slaDataOp();
    if (window.saveFeedbackConfigToCloud) window.saveFeedbackConfigToCloud(feedbackConfig);
    window.sluitAlleModals();
    window.renderConfigExtraVragen();
};

window.deleteExtraVraag = function(id) {
    if (confirm("Weet je zeker dat je deze vraag wilt verwijderen?")) {
        feedbackConfig.extraVragen = (feedbackConfig.extraVragen || []).filter(v => v.id != id);
        slaDataOp();
        if (window.saveFeedbackConfigToCloud) window.saveFeedbackConfigToCloud(feedbackConfig);
        window.renderConfigExtraVragen();
    }
};

window.moveExtraVraag = function(id, direction) {
    const list = feedbackConfig.extraVragen || [];
    const idx = list.findIndex(v => v.id == id);
    if (idx === -1) return;
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= list.length) return;

    const item = list.splice(idx, 1)[0];
    list.splice(targetIdx, 0, item);
    feedbackConfig.extraVragen = list;
    slaDataOp();
    if (window.saveFeedbackConfigToCloud) window.saveFeedbackConfigToCloud(feedbackConfig);
    window.renderConfigExtraVragen();
};

window.saveFeedbackConfig = async function() {
    const getVal = (id, def = "") => { const el = document.getElementById(id); return el ? el.value.trim() : def; };
    const getCheck = (id, def = true) => { const el = document.getElementById(id); return el ? el.checked : def; };

    // 1. Titels
    feedbackConfig.titel = getVal('cfgFormTitel', defaultFeedbackConfig.titel);
    feedbackConfig.ondertitel = getVal('cfgFormOndertitel', defaultFeedbackConfig.ondertitel);
    feedbackConfig.bedankTitel = getVal('cfgBedankTitel', defaultFeedbackConfig.bedankTitel);
    feedbackConfig.bedankTekst = getVal('cfgBedankTekst', defaultFeedbackConfig.bedankTekst);

    // 2. Secties
    feedbackConfig.secties = feedbackConfig.secties || {};

    feedbackConfig.secties.sterren = {
        actief: getCheck('cfgSecSterrenActief', true),
        titel: getVal('cfgSecSterrenTitel', '⭐ 1. Algemene beoordeling'),
        toelichting: getVal('cfgSecSterrenToelichting', 'Hoe beoordeel je deze leskist over het geheel genomen?')
    };

    feedbackConfig.secties.enthousiasme = {
        actief: getCheck('cfgSecEnthousiasmeActief', true),
        titel: getVal('cfgSecEnthousiasmeTitel', '👥 2. Ervaring & enthousiasme in de klas'),
        toelichting: getVal('cfgSecEnthousiasmeToelichting', 'Hoe hebben de leerlingen het werken met dit materiaal ervaren?'),
        opties: getVal('cfgSecEnthousiasmeOpties', '').split(',').map(s => s.trim()).filter(s => s.length > 0)
    };

    feedbackConfig.secties.compleetheid = {
        actief: getCheck('cfgSecCompleetheidActief', true),
        label: getVal('cfgSecCompleetheidLabel', 'Kwaliteit & compleetheid van de kist:'),
        opties: getVal('cfgSecCompleetheidOpties', '').split(',').map(s => s.trim()).filter(s => s.length > 0)
    };

    feedbackConfig.secties.toelichting = {
        actief: getCheck('cfgSecToelichtingActief', true),
        label: getVal('cfgSecToelichtingLabel', 'Toelichting of ervaringen uit de les:'),
        placeholder: getVal('cfgSecToelichtingPlaceholder', '')
    };

    // DG Domeinen ophalen uit de bewerkbare inputs
    const domeinen = feedbackConfig.secties.dgDoelen ? (feedbackConfig.secties.dgDoelen.domeinen || []) : [];
    const updatedDomeinen = domeinen.map((d, idx) => {
        const titelEl = document.getElementById(`cfgDgTitel_${idx}`);
        const subEl = document.getElementById(`cfgDgSub_${idx}`);
        return {
            icoon: d.icoon || "🎯",
            titel: titelEl ? titelEl.value.trim() : d.titel,
            sub: subEl ? subEl.value.trim() : d.sub
        };
    });

    feedbackConfig.secties.dgDoelen = {
        actief: false,
        titel: getVal('cfgSecDgTitel', '🎯 3. Doelen Digitale Geletterdheid (DG)'),
        toelichting: getVal('cfgSecDgToelichting', 'Aan welke domeinen en vaardigheden uit de leerlijn Digitale Geletterdheid is tijdens dit project gewerkt?'),
        domeinen: updatedDomeinen.length > 0 ? updatedDomeinen : defaultFeedbackConfig.secties.dgDoelen.domeinen,
        opdrachtLabel: getVal('cfgSecDgOpdrachtLabel', 'Specifieke lesopdracht of kerndoel (optioneel):'),
        opdrachtPlaceholder: getVal('cfgSecDgOpdrachtPlaceholder', '')
    };

    feedbackConfig.secties.fotos = {
        actief: getCheck('cfgSecFotosActief', true),
        titel: getVal('cfgSecFotosTitel', '📸 3. Foto\'s & Resultaten delen (Optioneel)'),
        toelichting: getVal('cfgSecFotosToelichting', 'Deel foto\'s van leerlingen aan het werk, van het bouwwerk of het eindresultaat.'),
        avg: getVal('cfgSecFotosAvg', defaultFeedbackConfig.secties.fotos.avg)
    };

    feedbackConfig.secties.onedrive = {
        actief: getCheck('cfgSecOnedriveActief', true),
        label: getVal('cfgSecOnedriveLabel', 'Of deel een link naar jullie school SharePoint / OneDrive foto-map:')
    };

    feedbackConfig.secties.quote = {
        actief: getCheck('cfgSecQuoteActief', true),
        label: getVal('cfgSecQuoteLabel', 'Quote van een leerling of gouden tip (optioneel):'),
        placeholder: getVal('cfgSecQuotePlaceholder', '')
    };

    slaDataOp();

    const saveIcon = document.getElementById('saveConfigIcon');
    if (saveIcon) saveIcon.innerText = '⏳';

    if (window.saveFeedbackConfigToCloud) {
        await window.saveFeedbackConfigToCloud(feedbackConfig);
    }

    if (saveIcon) saveIcon.innerText = '✅';
    setTimeout(() => { if (saveIcon) saveIcon.innerText = '💾'; }, 2000);

    alert("✅ Feedbackformulier configuratie succesvol opgeslagen!\\n\\nAlle wijzigingen in vragen, titels en opties zijn nu direct actief in het live feedbackformulier.");
};

window.resetFeedbackConfig = async function() {
    if (confirm("Weet je zeker dat je alle vragen en instellingen van het feedbackformulier wilt resetten naar de standaard Wonderwijs waarden?")) {
        feedbackConfig = JSON.parse(JSON.stringify(defaultFeedbackConfig));
        slaDataOp();
        if (window.saveFeedbackConfigToCloud) {
            await window.saveFeedbackConfigToCloud(feedbackConfig);
        }
        window.renderFeedbackConfigTab();
        alert("🔄 Feedbackformulier instellingen zijn succesvol hersteld naar standaard!");
    }
};

// ==========================================
// E-MAILTEMPLATE BEHEER VOOR GOEDKEURINGEN & FEEDBACK
// ==========================================
window.actieveEmailTemplateKey = 'goedkeuring';

window.getEmailTemplates = function() {
    return emailTemplates || defaultEmailTemplates;
};

window.kiesEmailTemplateTab = function(key) {
    window.actieveEmailTemplateKey = (key === 'feedback') ? 'feedback' : 'goedkeuring';
    window.laadEmailTemplatesInAdmin();
};

window.laadEmailTemplatesInAdmin = function() {
    const tpls = window.getEmailTemplates();
    const key = window.actieveEmailTemplateKey === 'feedback' ? 'feedback' : 'goedkeuring';
    const actieveTpl = tpls[key] || defaultEmailTemplates[key];

    const btnGk = document.getElementById('btnSwitchTplGoedkeuring');
    const btnFb = document.getElementById('btnSwitchTplFeedback');
    const titleEl = document.getElementById('emailTplHeaderTitle');
    const btnVarFb = document.getElementById('btnVarFeedbackLink');

    if (btnGk) btnGk.className = key === 'goedkeuring' ? 'pill-btn primary' : 'pill-btn secondary';
    if (btnFb) btnFb.className = key === 'feedback' ? 'pill-btn primary' : 'pill-btn secondary';
    if (titleEl) {
        titleEl.innerHTML = key === 'feedback'
            ? '<span>⭐</span> E-mailtemplate Feedbackformulier'
            : '<span>✉️</span> E-mailtemplate Goedkeuring';
    }
    if (btnVarFb) btnVarFb.style.display = key === 'feedback' ? 'inline-flex' : 'none';

    const onderwerpInput = document.getElementById('emailTplOnderwerp');
    const tekstTextarea = document.getElementById('emailTplTekst');

    if (onderwerpInput) onderwerpInput.value = actieveTpl.onderwerp || defaultEmailTemplates[key].onderwerp;
    if (tekstTextarea) tekstTextarea.value = actieveTpl.tekst || defaultEmailTemplates[key].tekst;

    window.updateEmailPreview();
};

window.updateEmailPreview = function() {
    const key = window.actieveEmailTemplateKey === 'feedback' ? 'feedback' : 'goedkeuring';
    const onderwerpInput = document.getElementById('emailTplOnderwerp');
    const tekstTextarea = document.getElementById('emailTplTekst');
    const previewOnderwerp = document.getElementById('emailPreviewOnderwerp');
    const previewTekst = document.getElementById('emailPreviewTekst');

    const rawOnderwerp = (onderwerpInput && onderwerpInput.value) ? onderwerpInput.value : (emailTemplates[key]?.onderwerp || defaultEmailTemplates[key].onderwerp);
    const rawTekst = (tekstTextarea && tekstTextarea.value) ? tekstTextarea.value : (emailTemplates[key]?.tekst || defaultEmailTemplates[key].tekst);

    const beheerderNaam = localStorage.getItem('ww_huidige_leerkracht') || "Beheerder Verwonderlab";

    const sampleVervang = (txt) => {
        return (txt || "")
            .replace(/\{naam\}/g, "Juf Sanne")
            .replace(/\{docent\}/g, "Juf Sanne")
            .replace(/\{kist\}/g, "Dash & Dot Robot Kist")
            .replace(/\{materiaal\}/g, "Dash & Dot Robot Kist")
            .replace(/\{periode\}/g, "Periode 2 (03-11 t/m 18-12)")
            .replace(/\{school\}/g, "De Wegwijzer")
            .replace(/\{locatie\}/g, "De Wegwijzer")
            .replace(/\{beheerder\}/g, beheerderNaam)
            .replace(/\{feedback_link\}/g, "https://verwonderlabportaal.vercel.app/feedback?resId=12345")
            .replace(/\{portal_link\}/g, "https://verwonderlabportaal.vercel.app/")
            .replace(/\{datum\}/g, new Date().toLocaleDateString('nl-NL'));
    };

    if (previewOnderwerp) previewOnderwerp.innerText = sampleVervang(rawOnderwerp);
    if (previewTekst) previewTekst.innerText = sampleVervang(rawTekst);
};

window.insertVariableInEmail = function(tag) {
    const textarea = document.getElementById('emailTplTekst');
    if (!textarea) return;

    const start = textarea.selectionStart || 0;
    const end = textarea.selectionEnd || 0;
    const text = textarea.value;

    textarea.value = text.substring(0, start) + tag + text.substring(end);
    textarea.selectionStart = textarea.selectionEnd = start + tag.length;
    textarea.focus();

    window.updateEmailPreview();
};

window.saveEmailTemplate = async function() {
    const onderwerpInput = document.getElementById('emailTplOnderwerp');
    const tekstTextarea = document.getElementById('emailTplTekst');
    const saveIcon = document.getElementById('saveEmailTplIcon');

    const onderwerp = onderwerpInput ? onderwerpInput.value.trim() : "";
    const tekst = tekstTextarea ? tekstTextarea.value.trim() : "";

    if (!onderwerp) {
        alert("⚠️ Geef een e-mailonderwerp op.");
        return;
    }
    if (!tekst) {
        alert("⚠️ Geef de e-mailtekst op.");
        return;
    }

    const key = window.actieveEmailTemplateKey === 'feedback' ? 'feedback' : 'goedkeuring';
    emailTemplates[key] = {
        onderwerp: onderwerp,
        tekst: tekst,
        gewijzigdOp: new Date().toISOString()
    };

    slaDataOp();

    if (saveIcon) saveIcon.innerText = "⏳";
    if (typeof window.saveEmailTemplatesToCloud === "function") {
        await window.saveEmailTemplatesToCloud(emailTemplates);
    }
    if (saveIcon) saveIcon.innerText = "✅";

    setTimeout(() => {
        if (saveIcon) saveIcon.innerText = "💾";
    }, 2000);

    const label = key === 'feedback' ? 'het feedbackformulier' : 'goedkeuringen';
    alert(`✅ E-mailtemplate voor ${label} is succesvol opgeslagen!\n\nVoortaan wordt deze aangepaste tekst en onderwerp klaargezet in Microsoft Outlook.`);
};

window.resetEmailTemplate = async function() {
    const key = window.actieveEmailTemplateKey === 'feedback' ? 'feedback' : 'goedkeuring';
    const label = key === 'feedback' ? 'het feedbackformulier' : 'goedkeuringen';
    if (confirm(`Weet je zeker dat je de e-mailtemplate voor ${label} wilt resetten naar de standaard Wonderwijs tekst?`)) {
        emailTemplates[key] = JSON.parse(JSON.stringify(defaultEmailTemplates[key]));
        slaDataOp();
        if (typeof window.saveEmailTemplatesToCloud === "function") {
            await window.saveEmailTemplatesToCloud(emailTemplates);
        }
        window.laadEmailTemplatesInAdmin();
        alert("🔄 De standaard e-mailtemplate is hersteld!");
    }
};

window.testGoedkeuringsMail = function() {
    const key = window.actieveEmailTemplateKey === 'feedback' ? 'feedback' : 'goedkeuring';
    const onderwerpInput = document.getElementById('emailTplOnderwerp');
    const tekstTextarea = document.getElementById('emailTplTekst');

    const rawOnderwerp = (onderwerpInput && onderwerpInput.value) ? onderwerpInput.value : (emailTemplates[key]?.onderwerp || defaultEmailTemplates[key].onderwerp);
    const rawTekst = (tekstTextarea && tekstTextarea.value) ? tekstTextarea.value : (emailTemplates[key]?.tekst || defaultEmailTemplates[key].tekst);
    const beheerderNaam = localStorage.getItem('ww_huidige_leerkracht') || "Beheerder Verwonderlab";

    const sampleVervang = (txt) => {
        return (txt || "")
            .replace(/\{naam\}/g, "Juf Sanne")
            .replace(/\{docent\}/g, "Juf Sanne")
            .replace(/\{kist\}/g, "Dash & Dot Robot Kist")
            .replace(/\{materiaal\}/g, "Dash & Dot Robot Kist")
            .replace(/\{periode\}/g, "Periode 2 (03-11 t/m 18-12)")
            .replace(/\{school\}/g, "De Wegwijzer")
            .replace(/\{locatie\}/g, "De Wegwijzer")
            .replace(/\{beheerder\}/g, beheerderNaam)
            .replace(/\{feedback_link\}/g, "https://verwonderlabportaal.vercel.app/feedback?resId=12345")
            .replace(/\{portal_link\}/g, "https://verwonderlabportaal.vercel.app/")
            .replace(/\{datum\}/g, new Date().toLocaleDateString('nl-NL'));
    };

    const testSubject = sampleVervang(rawOnderwerp);
    const testBody = sampleVervang(rawTekst);

    window.openInOutlook("sanne.vanderwal@wonderwijs.nl", testSubject, testBody);
};

const historischeReserveringenData = [
  {
    "id": 3001,
    "kist": "N/A",
    "leerkracht": "Eleonora Hendriks-Knuiman",
    "school": "Sterrenbos",
    "aanvragerEmail": "e.hendriks@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3002,
    "kist": "VR Brillen set 2 (4 items)",
    "leerkracht": "Eleonora Hendriks-Knuiman",
    "school": "Sterrenbos",
    "aanvragerEmail": "e.hendriks@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3003,
    "kist": "Sphero Mini",
    "leerkracht": "Kim Beckers",
    "school": "Tuin 17",
    "aanvragerEmail": "k.beckers@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3004,
    "kist": "3d pennen groepsset (5 items)",
    "leerkracht": "Kim Beckers",
    "school": "Tuin 17",
    "aanvragerEmail": "k.beckers@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3005,
    "kist": "Greenscreenstudio groot 1",
    "leerkracht": "Kim Beckers",
    "school": "Tuin 17",
    "aanvragerEmail": "k.beckers@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3006,
    "kist": "Lego Education Spike Essential (6 boxen)",
    "leerkracht": "Danielle Creuwels",
    "school": "Tuin 17",
    "aanvragerEmail": "d.creuwels@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3007,
    "kist": "Lego Education Bricq (2 items)",
    "leerkracht": "Timon van Diepen",
    "school": "Holthuus",
    "aanvragerEmail": "T.vanDiepen@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3008,
    "kist": "Kiene Klanken en vormen",
    "leerkracht": "Alice Zweers",
    "school": "Startblok",
    "aanvragerEmail": "a.zweers@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3009,
    "kist": "Ozobot groepsset (12 items)",
    "leerkracht": "Doris Hoogveld",
    "school": "Stap voor Stap",
    "aanvragerEmail": "d.hoogveld@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3010,
    "kist": "Osmo pakket A (2 items)",
    "leerkracht": "Lise Visser",
    "school": "Elstar",
    "aanvragerEmail": "l.visser@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3011,
    "kist": "Osmo pakket B (2 items)",
    "leerkracht": "Lise Visser",
    "school": "Elstar",
    "aanvragerEmail": "l.visser@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3012,
    "kist": "4 iPads",
    "leerkracht": "Kim Beckers",
    "school": "Tuin 17",
    "aanvragerEmail": "k.beckers@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3013,
    "kist": "Intelino groepsset (4 items)",
    "leerkracht": "Doris Hoogveld",
    "school": "Stap voor Stap",
    "aanvragerEmail": "d.hoogveld@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3014,
    "kist": "Greenscreenbox nr. 2",
    "leerkracht": "Sterre Witpeerd",
    "school": "Elstar",
    "aanvragerEmail": "s.witpeerd@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3015,
    "kist": "Greenscreenbox nr. 3",
    "leerkracht": "Sterre Witpeerd",
    "school": "Elstar",
    "aanvragerEmail": "s.witpeerd@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3016,
    "kist": "Beaverbot 1",
    "leerkracht": "Kim Beckers",
    "school": "Tuin 17",
    "aanvragerEmail": "k.beckers@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3017,
    "kist": "Beaverbot 2",
    "leerkracht": "Kim Beckers",
    "school": "Tuin 17",
    "aanvragerEmail": "k.beckers@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3018,
    "kist": "Greenscreenstudio klein (1)",
    "leerkracht": "Esther Aukes",
    "school": "Sunte Werfert",
    "aanvragerEmail": "e.aukes@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3019,
    "kist": "Greenscreenstudio klein (1)",
    "leerkracht": "Birgit Van Hal",
    "school": "Sunte Werfert",
    "aanvragerEmail": "b.vanhal@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3020,
    "kist": "Duplo Coding Express",
    "leerkracht": "Paul Baayens",
    "school": "Esdoorn",
    "aanvragerEmail": "p.baayens@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3021,
    "kist": "Easi scope (6 items) 1",
    "leerkracht": "Günther Wüpping",
    "school": "Sint Jacobusschool",
    "aanvragerEmail": "g.wupping@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3022,
    "kist": "Podcaststudio groot",
    "leerkracht": "Heli Schouten",
    "school": "Startblok",
    "aanvragerEmail": "h.schouten@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": "Is deze eventueel iets eerder verkrijgbaar?"
  },
  {
    "id": 3023,
    "kist": "Infento Talent Kit (groepsset)",
    "leerkracht": "Linda Bouwmeister - Rikken",
    "school": "Sterrenbos",
    "aanvragerEmail": "l.bouwmeister@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "Geaccepteerd",
    "toelichting": "Groep 8a"
  },
  {
    "id": 3024,
    "kist": "Sphero Indi groepsset (8 items)",
    "leerkracht": "Nicole Storteler",
    "school": "Stap voor Stap",
    "aanvragerEmail": "n.storteler@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3025,
    "kist": "Cue Robot",
    "leerkracht": "Machel Haag",
    "school": "Esdoorn",
    "aanvragerEmail": "m.haag@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3026,
    "kist": "Makey Makey",
    "leerkracht": "Machel Haag",
    "school": "Esdoorn",
    "aanvragerEmail": "m.haag@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3027,
    "kist": "Lego Education Spike Prime (6 boxen)",
    "leerkracht": "Machel Haag",
    "school": "Esdoorn",
    "aanvragerEmail": "m.haag@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 3028,
    "kist": "Greenscreenstudio groot 2",
    "leerkracht": "Milan Vigilante",
    "school": "Okkernoot",
    "aanvragerEmail": "m.vigilante@wonderwijs.nl",
    "periode": "Periode 3 schooljaar 2026/2027",
    "periodeNaam": "Periode 3 schooljaar 2026/2027",
    "periodeId": 3,
    "status": "In afwachting",
    "toelichting": ""
  },

  {
    "id": 4001,
    "kist": "mTiny",
    "leerkracht": "Myra Janssen",
    "school": "Sint Jacobusschool",
    "aanvragerEmail": "myra.janssen@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4002,
    "kist": "VR Brillen set 2 (4 items)",
    "leerkracht": "Eleonora Hendriks-Knuiman",
    "school": "Sterrenbos",
    "aanvragerEmail": "e.hendriks@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4003,
    "kist": "Greenscreenbox nr. 1",
    "leerkracht": "Eleonora Hendriks-Knuiman",
    "school": "Sterrenbos",
    "aanvragerEmail": "e.hendriks@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4004,
    "kist": "Infento Talent Kit (groepsset)",
    "leerkracht": "Eleonora Hendriks-Knuiman",
    "school": "Sterrenbos",
    "aanvragerEmail": "e.hendriks@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4005,
    "kist": "Infento: discovery set (groepsset)",
    "leerkracht": "Eleonora Hendriks-Knuiman",
    "school": "Sterrenbos",
    "aanvragerEmail": "e.hendriks@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4006,
    "kist": "Lego Education Spike Essential (6 boxen)",
    "leerkracht": "Kim Beckers",
    "school": "Tuin 17",
    "aanvragerEmail": "k.beckers@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4007,
    "kist": "Micro:bit groepsset (20+ items)",
    "leerkracht": "Kim Beckers",
    "school": "Tuin 17",
    "aanvragerEmail": "k.beckers@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4008,
    "kist": "Photon Robot",
    "leerkracht": "Timon van Diepen",
    "school": "Holthuus",
    "aanvragerEmail": "T.vanDiepen@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4009,
    "kist": "3d pennen groepsset (5 items)",
    "leerkracht": "Doris Hoogveld",
    "school": "Stap voor Stap",
    "aanvragerEmail": "d.hoogveld@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4010,
    "kist": "Greenscreenbox nr. 2",
    "leerkracht": "Sterre Witpeerd",
    "school": "Elstar",
    "aanvragerEmail": "s.witpeerd@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4011,
    "kist": "Greenscreenbox nr. 3",
    "leerkracht": "Sterre Witpeerd",
    "school": "Elstar",
    "aanvragerEmail": "s.witpeerd@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4012,
    "kist": "Intelino groepsset (4 items)",
    "leerkracht": "Fraukje Berndsen",
    "school": "Sint Jacobusschool",
    "aanvragerEmail": "f.berndsen@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4013,
    "kist": "Osmo pakket A (2 items)",
    "leerkracht": "Foekje Bras",
    "school": "Elstar",
    "aanvragerEmail": "f.bras@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4014,
    "kist": "Osmo pakket B (2 items)",
    "leerkracht": "Foekje Bras",
    "school": "Elstar",
    "aanvragerEmail": "f.bras@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4015,
    "kist": "Sphero Indi groepsset (8 items)",
    "leerkracht": "Judith Stassen-Liefrink",
    "school": "SamSam",
    "aanvragerEmail": "j.stassen@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4016,
    "kist": "Ozobot groepsset (12 items)",
    "leerkracht": "Linda Bouwmeister - Rikken",
    "school": "Sterrenbos",
    "aanvragerEmail": "l.bouwmeister@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": "Groep 8A"
  },
  {
    "id": 4017,
    "kist": "Beaverbot 1",
    "leerkracht": "Sanne Bedeaux",
    "school": "Tichelaar",
    "aanvragerEmail": "s.bedeaux@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4018,
    "kist": "Sphero Mini",
    "leerkracht": "Karin Wilmink-Nab",
    "school": "Sint Jacobusschool",
    "aanvragerEmail": "k.nab@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4019,
    "kist": "Easi scope (6 items) 1",
    "leerkracht": "Nicole Storteler",
    "school": "Stap voor Stap",
    "aanvragerEmail": "n.storteler@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4020,
    "kist": "Virtuali-Tee",
    "leerkracht": "Nicole Storteler",
    "school": "Stap voor Stap",
    "aanvragerEmail": "n.storteler@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 4021,
    "kist": "Lego Education Spike Prime (6 boxen)",
    "leerkracht": "Else-marije van de Werken",
    "school": "Startblok",
    "aanvragerEmail": "e.vandewerken@wonderwijs.nl",
    "periode": "Periode 4 schooljaar 2026/2027",
    "periodeNaam": "Periode 4 schooljaar 2026/2027",
    "periodeId": 4,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5001,
    "kist": "VR Brillen set 1 (4 items)",
    "leerkracht": "Eleonora Hendriks-Knuiman",
    "school": "Sterrenbos",
    "aanvragerEmail": "e.hendriks@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5002,
    "kist": "Greenscreenbox nr. 1",
    "leerkracht": "Eleonora Hendriks-Knuiman",
    "school": "Sterrenbos",
    "aanvragerEmail": "e.hendriks@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5003,
    "kist": "Infento: discovery set (groepsset)",
    "leerkracht": "Eleonora Hendriks-Knuiman",
    "school": "Sterrenbos",
    "aanvragerEmail": "e.hendriks@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5004,
    "kist": "Infento Talent Kit (groepsset)",
    "leerkracht": "Eleonora Hendriks-Knuiman",
    "school": "Sterrenbos",
    "aanvragerEmail": "e.hendriks@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5005,
    "kist": "Virtuali-Tee",
    "leerkracht": "Bram Eerden",
    "school": "(ver)Wonderlab",
    "aanvragerEmail": "b.eerden@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": "Ik werk op de regenboog"
  },
  {
    "id": 5006,
    "kist": "Greenscreenbox nr. 2",
    "leerkracht": "Alice Zweers",
    "school": "Startblok",
    "aanvragerEmail": "a.zweers@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5007,
    "kist": "Easi scope (6 items) 1",
    "leerkracht": "Robin Knipping",
    "school": "Elstar",
    "aanvragerEmail": "r.knipping@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": "thema 3 groep 7/8"
  },
  {
    "id": 5008,
    "kist": "Duplo Coding Express",
    "leerkracht": "Alice Zweers",
    "school": "Startblok",
    "aanvragerEmail": "a.zweers@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5009,
    "kist": "Duplo Coding Express",
    "leerkracht": "Alice Zweers",
    "school": "Startblok",
    "aanvragerEmail": "a.zweers@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5010,
    "kist": "Kiene Klanken en vormen",
    "leerkracht": "Alice Zweers",
    "school": "Startblok",
    "aanvragerEmail": "a.zweers@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5011,
    "kist": "Piximakey nr. 1",
    "leerkracht": "Sterre Witpeerd",
    "school": "Elstar",
    "aanvragerEmail": "s.witpeerd@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5012,
    "kist": "Piximakey nr. 2",
    "leerkracht": "Sterre Witpeerd",
    "school": "Elstar",
    "aanvragerEmail": "s.witpeerd@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5013,
    "kist": "Lego Education Spike Essential (6 boxen)",
    "leerkracht": "Fraukje Berndsen",
    "school": "Sint Jacobusschool",
    "aanvragerEmail": "f.berndsen@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5015,
    "kist": "Beaverbot 1",
    "leerkracht": "Myra Janssen",
    "school": "Sint Jacobusschool",
    "aanvragerEmail": "myra.janssen@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5016,
    "kist": "Beaverbot 2",
    "leerkracht": "Myra Janssen",
    "school": "Sint Jacobusschool",
    "aanvragerEmail": "myra.janssen@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5017,
    "kist": "Makey Makey",
    "leerkracht": "Doris Hoogveld",
    "school": "Stap voor Stap",
    "aanvragerEmail": "d.hoogveld@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "Afgewezen",
    "toelichting": ""
  },
  {
    "id": 5018,
    "kist": "Micro:bit groepsset (20+ items)",
    "leerkracht": "Doris Hoogveld",
    "school": "Stap voor Stap",
    "aanvragerEmail": "d.hoogveld@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5019,
    "kist": "Lego Education Spike Prime (6 boxen)",
    "leerkracht": "Linda Bouwmeister - Rikken",
    "school": "Sterrenbos",
    "aanvragerEmail": "l.bouwmeister@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": "Groep 8A Linda"
  },
  {
    "id": 5020,
    "kist": "3D printer nr. 1",
    "leerkracht": "Rody de Vries",
    "school": "Sterrenbos",
    "aanvragerEmail": "r.devries@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5021,
    "kist": "3d printer nr. 2",
    "leerkracht": "Rody de Vries",
    "school": "Sterrenbos",
    "aanvragerEmail": "r.devries@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5022,
    "kist": "Ozobot groepsset (12 items)",
    "leerkracht": "Rody de Vries",
    "school": "Sterrenbos",
    "aanvragerEmail": "r.devries@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5023,
    "kist": "Lego Education Bricq (2 items)",
    "leerkracht": "Rody de Vries",
    "school": "Sterrenbos",
    "aanvragerEmail": "r.devries@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5024,
    "kist": "VR Brillen set 2 (4 items)",
    "leerkracht": "Rody de Vries",
    "school": "Sterrenbos",
    "aanvragerEmail": "r.devries@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 5025,
    "kist": "Sphero Indi groepsset (8 items)",
    "leerkracht": "Rody de Vries",
    "school": "Sterrenbos",
    "aanvragerEmail": "r.devries@wonderwijs.nl",
    "periode": "Periode 5 schooljaar 2026/2027",
    "periodeNaam": "Periode 5 schooljaar 2026/2027",
    "periodeId": 5,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6001,
    "kist": "3d pennen groepsset (5 items)",
    "leerkracht": "Myra Janssen",
    "school": "Sint Jacobusschool",
    "aanvragerEmail": "myra.janssen@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6002,
    "kist": "Podcaststudio groot",
    "leerkracht": "Jorn Hendriks",
    "school": "Stap voor Stap",
    "aanvragerEmail": "jorn.hendriks@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6003,
    "kist": "VR Brillen set 1 (4 items)",
    "leerkracht": "Koen Bleeker",
    "school": "(ver)Wonderlab",
    "aanvragerEmail": "K.Bleeker@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": "Ik werk op IKC de Regenboog"
  },
  {
    "id": 6004,
    "kist": "Piximakey nr. 2",
    "leerkracht": "Danielle Creuwels",
    "school": "Tuin 17",
    "aanvragerEmail": "d.creuwels@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6005,
    "kist": "Infento: discovery set (groepsset)",
    "leerkracht": "Heidi Lentjes-Van Heugten",
    "school": "Sterrenbos",
    "aanvragerEmail": "h.vanheugten@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": "Als het mogelijk is met 1 les begeleiding bij de opstart van het project."
  },
  {
    "id": 6006,
    "kist": "mTiny",
    "leerkracht": "Alice Zweers",
    "school": "Startblok",
    "aanvragerEmail": "a.zweers@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6007,
    "kist": "Duplo Coding Express",
    "leerkracht": "Alice Zweers",
    "school": "Startblok",
    "aanvragerEmail": "a.zweers@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6008,
    "kist": "Kiene Klanken en vormen",
    "leerkracht": "Alice Zweers",
    "school": "Startblok",
    "aanvragerEmail": "a.zweers@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6009,
    "kist": "Virtuali-Tee",
    "leerkracht": "Lise Visser",
    "school": "Elstar",
    "aanvragerEmail": "l.visser@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6010,
    "kist": "Easi scope (6 items) 1",
    "leerkracht": "Sterre Witpeerd",
    "school": "Elstar",
    "aanvragerEmail": "s.witpeerd@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6011,
    "kist": "Makey Makey",
    "leerkracht": "Doris Hoogveld",
    "school": "Stap voor Stap",
    "aanvragerEmail": "d.hoogveld@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "Afgewezen",
    "toelichting": ""
  },
  {
    "id": 6012,
    "kist": "Micro:bit groepsset (20+ items)",
    "leerkracht": "Doris Hoogveld",
    "school": "Stap voor Stap",
    "aanvragerEmail": "d.hoogveld@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6013,
    "kist": "Sphero Indi groepsset (8 items)",
    "leerkracht": "Elize van Tongeren",
    "school": "Startblok",
    "aanvragerEmail": "e.vantongeren@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6014,
    "kist": "Lego Education Spike Essential (6 boxen)",
    "leerkracht": "Jamie Schlief",
    "school": "Holthuus",
    "aanvragerEmail": "j.schlief@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6015,
    "kist": "Beaverbot 1",
    "leerkracht": "Amanda Beekman",
    "school": "Startblok",
    "aanvragerEmail": "a.beekman@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6016,
    "kist": "Beaverbot 2",
    "leerkracht": "Amanda Beekman",
    "school": "Startblok",
    "aanvragerEmail": "a.beekman@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6017,
    "kist": "Ozobot groepsset (12 items)",
    "leerkracht": "Judith Helsen",
    "school": "Abacus",
    "aanvragerEmail": "j.helsen@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6018,
    "kist": "VR Brillen set 2 (4 items)",
    "leerkracht": "Karin Wilmink-Nab",
    "school": "Sint Jacobusschool",
    "aanvragerEmail": "k.nab@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 6019,
    "kist": "Intelino groepsset (4 items)",
    "leerkracht": "Nicole Storteler",
    "school": "Stap voor Stap",
    "aanvragerEmail": "n.storteler@wonderwijs.nl",
    "periode": "Periode 6 schooljaar 2026/2027",
    "periodeNaam": "Periode 6 schooljaar 2026/2027",
    "periodeId": 6,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7001,
    "kist": "3D printer nr. 1",
    "leerkracht": "Eleonora Hendriks-Knuiman",
    "school": "Sterrenbos",
    "aanvragerEmail": "e.hendriks@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7002,
    "kist": "3d pennen groepsset (5 items)",
    "leerkracht": "Eleonora Hendriks-Knuiman",
    "school": "Sterrenbos",
    "aanvragerEmail": "e.hendriks@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7003,
    "kist": "Plugo",
    "leerkracht": "Alice Zweers",
    "school": "Startblok",
    "aanvragerEmail": "a.zweers@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7004,
    "kist": "Greenscreenbox nr. 1",
    "leerkracht": "Robin Knipping",
    "school": "Elstar",
    "aanvragerEmail": "r.knipping@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": "thema 4 groep 7/8"
  },
  {
    "id": 7005,
    "kist": "Lego Education Spike Essential (6 boxen)",
    "leerkracht": "Lise Visser",
    "school": "Elstar",
    "aanvragerEmail": "l.visser@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7006,
    "kist": "Podcaststudio klein",
    "leerkracht": "Sterre Witpeerd",
    "school": "Elstar",
    "aanvragerEmail": "s.witpeerd@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7007,
    "kist": "Sphero Indi groepsset (8 items)",
    "leerkracht": "Elize van Tongeren",
    "school": "Startblok",
    "aanvragerEmail": "e.vantongeren@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7008,
    "kist": "Easi scope (6 items) 1",
    "leerkracht": "Paul Baayens",
    "school": "Esdoorn",
    "aanvragerEmail": "p.baayens@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7009,
    "kist": "Beaverbot 1",
    "leerkracht": "Maaike Dukers",
    "school": "Holthuus",
    "aanvragerEmail": "m.dukers@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7010,
    "kist": "Beaverbot 2",
    "leerkracht": "Maaike Dukers",
    "school": "Holthuus",
    "aanvragerEmail": "m.dukers@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7011,
    "kist": "mTiny",
    "leerkracht": "Nicole Storteler",
    "school": "Stap voor Stap",
    "aanvragerEmail": "n.storteler@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7012,
    "kist": "Ozobot groepsset (12 items)",
    "leerkracht": "Nienke Stam",
    "school": "Kameleon",
    "aanvragerEmail": "n.stam@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7013,
    "kist": "Micro:bit groepsset (20+ items)",
    "leerkracht": "Henriëtte Vergoossen",
    "school": "SamSam",
    "aanvragerEmail": "h.vergoossen@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7014,
    "kist": "Dash Robot",
    "leerkracht": "Annemarie Elkhuizen",
    "school": "Binnenstebuiten",
    "aanvragerEmail": "a.elkhuizen@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 7015,
    "kist": "Photon Robot",
    "leerkracht": "Annemarie Elkhuizen",
    "school": "Binnenstebuiten",
    "aanvragerEmail": "a.elkhuizen@wonderwijs.nl",
    "periode": "Periode 7 schooljaar 2026/2027",
    "periodeNaam": "Periode 7 schooljaar 2026/2027",
    "periodeId": 7,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8001,
    "kist": "Kiene Klanken en vormen",
    "leerkracht": "Cindy Bakker",
    "school": "Tuin 17",
    "aanvragerEmail": "c.bakker@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8002,
    "kist": "Plugo",
    "leerkracht": "Myra Janssen",
    "school": "Sint Jacobusschool",
    "aanvragerEmail": "myra.janssen@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8003,
    "kist": "3D printer nr. 1",
    "leerkracht": "Eleonora Hendriks-Knuiman",
    "school": "Sterrenbos",
    "aanvragerEmail": "e.hendriks@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8004,
    "kist": "N/A (Algemeen)",
    "leerkracht": "Annemarie Elkhuizen",
    "school": "Binnenstebuiten",
    "aanvragerEmail": "a.elkhuizen@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": "Groep 6 roze, Annemarie, a.elkhuizen@wonderwijs.nl"
  },
  {
    "id": 8005,
    "kist": "Intelino groepsset (4 items)",
    "leerkracht": "Annemarie Elkhuizen",
    "school": "Binnenstebuiten",
    "aanvragerEmail": "a.elkhuizen@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": "Groep 6 roze Annemarie: a.elkhuizen@wonderwijs.nl"
  },
  {
    "id": 8006,
    "kist": "Sphero Indi groepsset (8 items)",
    "leerkracht": "Judith Stassen-Liefrink",
    "school": "SamSam",
    "aanvragerEmail": "j.stassen@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8007,
    "kist": "VR Brillen set 2 (4 items)",
    "leerkracht": "Robbert van der Linde",
    "school": "Esdoorn",
    "aanvragerEmail": "r.vanderlinde@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8008,
    "kist": "3d pennen groepsset (5 items)",
    "leerkracht": "Alice Zweers",
    "school": "Startblok",
    "aanvragerEmail": "a.zweers@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8009,
    "kist": "Infento Talent Kit (groepsset)",
    "leerkracht": "Kelly van den Born",
    "school": "Regenboog",
    "aanvragerEmail": "k.vandenborn@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8010,
    "kist": "Podcaststudio klein",
    "leerkracht": "Sterre Witpeerd",
    "school": "Elstar",
    "aanvragerEmail": "s.witpeerd@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8011,
    "kist": "mTiny",
    "leerkracht": "Paul Baayens",
    "school": "Esdoorn",
    "aanvragerEmail": "p.baayens@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": "Groepen 1/2"
  },
  {
    "id": 8012,
    "kist": "Ozobot groepsset (12 items)",
    "leerkracht": "Paul Baayens",
    "school": "Esdoorn",
    "aanvragerEmail": "p.baayens@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8013,
    "kist": "Podcaststudio groot",
    "leerkracht": "Lisa Reijmers",
    "school": "Sterrenbos",
    "aanvragerEmail": "l.reijmers@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8014,
    "kist": "Piximakey nr. 1",
    "leerkracht": "Amanda Beekman",
    "school": "Startblok",
    "aanvragerEmail": "a.beekman@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8015,
    "kist": "Piximakey nr. 2",
    "leerkracht": "Amanda Beekman",
    "school": "Startblok",
    "aanvragerEmail": "a.beekman@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8016,
    "kist": "Beaverbot 1",
    "leerkracht": "Nicole Storteler",
    "school": "Stap voor Stap",
    "aanvragerEmail": "n.storteler@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8017,
    "kist": "Lego Education Spike Essential (6 boxen)",
    "leerkracht": "Else-marije van de Werken",
    "school": "Startblok",
    "aanvragerEmail": "e.vandewerken@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": "Mocht het eerder kunnen, dan houden we ons aanbevolen."
  },
  {
    "id": 8018,
    "kist": "4 iPads",
    "leerkracht": "Amanda Beekman",
    "school": "Startblok",
    "aanvragerEmail": "a.beekman@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8019,
    "kist": "Dash Robot",
    "leerkracht": "Annemarie Elkhuizen",
    "school": "Binnenstebuiten",
    "aanvragerEmail": "a.elkhuizen@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  },
  {
    "id": 8020,
    "kist": "Photon Robot",
    "leerkracht": "Annemarie Elkhuizen",
    "school": "Binnenstebuiten",
    "aanvragerEmail": "a.elkhuizen@wonderwijs.nl",
    "periode": "Periode 8 schooljaar 2026/2027",
    "periodeNaam": "Periode 8 schooljaar 2026/2027",
    "periodeId": 8,
    "status": "In afwachting",
    "toelichting": ""
  }
];


// ==========================================
// HISTORISCHE RESERVERINGEN OVERNAME & SYNC
// ==========================================
window.importeerHistorischeReserveringen = async function() {
    let aangepast = false;
    // 0. Herstel direct eventuele bestaande reserveringen zonder periode
    reserveringen.forEach(r => {
        const pObj = window.vindPeriode(r);
        if (pObj && pObj.naam) {
            r.periode = pObj.naam;
            r.periodeNaam = pObj.naam;
            if (pObj.id) r.periodeId = parseInt(pObj.id);
        } else if (r.periodeId) {
            r.periodeId = parseInt(r.periodeId);
            r.periode = `Periode ${r.periodeId} schooljaar 2026/2027`;
            r.periodeNaam = `Periode ${r.periodeId} schooljaar 2026/2027`;
        }
    });

    // 1. Zorg dat Periodes 1 t/m 8 canoniek en uniek zijn
    periodes = window.deduplicatePeriodes(periodes);
    if (typeof defaultWonderwijsPeriodes !== 'undefined' && Array.isArray(defaultWonderwijsPeriodes)) {
        defaultWonderwijsPeriodes.forEach(bp => {
            if (verwijderdePeriodes.includes(String(bp.id))) return;
            const pNum = bp.id;
            const bestaatAl = periodes.some(p => window.getPeriodeNummer(p) === pNum);
            if (!bestaatAl) {
                periodes.push({ ...bp });
                aangepast = true;
                if (window.savePeriodeToCloud) {
                    window.savePeriodeToCloud(bp).catch(e => console.warn('Cloud periode sync fout:', e));
                }
            }
        });
    }
    periodes = window.deduplicatePeriodes(periodes);

    // 2. Zorg dat alle scholen bestaan
    if (typeof defaultWonderwijsScholen !== 'undefined' && Array.isArray(defaultWonderwijsScholen)) {
        defaultWonderwijsScholen.forEach(bs => {
            if (!scholen.some(s => s.naam.toLowerCase() === bs.naam.toLowerCase())) {
                const nieuwId = scholen.length > 0 ? Math.max(...scholen.map(s => s.id || 0)) + 1 : bs.id;
                const schoolObj = { id: nieuwId, naam: bs.naam };
                scholen.push(schoolObj);
                aangepast = true;
                if (window.saveSchoolToCloud) {
                    window.saveSchoolToCloud(schoolObj).catch(e => console.warn('Cloud school sync fout:', e));
                }
            }
        });
    }

    // 3. Importeer historische reserveringen (voorkom dubbelingen én verwijderde items)
    if (typeof historischeReserveringenData !== 'undefined' && Array.isArray(historischeReserveringenData)) {
        let nieuwAantal = 0;
        historischeReserveringenData.forEach(hr => {
            const hrIdStr = hr.id.toString();
            // Als deze reservering door een beheerder is verwijderd of test item is: NOOIT meer opnieuw importeren!
            if (verwijderdeReserveringen.includes(hrIdStr) || verwijderdeReserveringen.includes(Number(hr.id)) || hrIdStr === '5014' || hr.leerkracht === 'Test') {
                return;
            }

            const bestaatAl = reserveringen.some(r => r.id == hr.id || String(r.id) === hrIdStr || (r._docId && r._docId === hrIdStr));

            if (!bestaatAl) {
                const resObj = {
                    id: hr.id,
                    kist: hr.kist,
                    leerkracht: hr.leerkracht,
                    school: hr.school,
                    aanvragerEmail: hr.aanvragerEmail,
                    periodeId: hr.periodeId,
                    periode: `Periode ${hr.periodeId} schooljaar 2026/2027`,
                    periodeNaam: `Periode ${hr.periodeId} schooljaar 2026/2027`,
                    status: hr.status || 'In afwachting',
                    toelichting: hr.toelichting || '',
                    opmerking: hr.toelichting || '',
                    aangevraagdOp: '2026-10-26'
                };
                reserveringen.push(resObj);
                nieuwAantal++;
                aangepast = true;
                if (window.isCurrentAdmin && window.isCurrentAdmin() && window.addReserveringToCloud) {
                    window.addReserveringToCloud(resObj).catch(e => console.warn('Cloud reservering sync fout:', e));
                }
            }
        });
        if (nieuwAantal > 0) {
            console.log('Historische reserveringen succesvol toegevoegd: ' + nieuwAantal);
        }
    }

    reserveringen.sort((a, b) => {
        const pA = window.vindPeriode(a);
        const pB = window.vindPeriode(b);
        const idA = parseInt(pA ? pA.id : a.periodeId) || 999;
        const idB = parseInt(pB ? pB.id : b.periodeId) || 999;
        if (idA !== idB) return idA - idB;
        return (a.kist || '').localeCompare(b.kist || '', 'nl');
    });

    if (aangepast) {
        slaDataOp();
        if (typeof renderBeheerdersTabellen === 'function') renderBeheerdersTabellen();
        if (typeof window.updateKalenderEnLijst === 'function') window.updateKalenderEnLijst();
        if (typeof window.renderMijnReserveringen === 'function') window.renderMijnReserveringen();
        if (typeof window.renderStatistiekenTab === 'function') window.renderStatistiekenTab();
        if (typeof window.renderReserveringsGrid === 'function') window.renderReserveringsGrid();
    }
};

// ==========================================
// HANDMATIGE RESERVERINGEN VOOR BEHEERDERS
// ==========================================
window.openHandmatigeReserveringModal = function() {
    const kistSelect = document.getElementById('handmatigKist');
    const schoolSelect = document.getElementById('handmatigSchool');
    const periodeSelect = document.getElementById('handmatigPeriode');
    const statusSelect = document.getElementById('handmatigStatus');
    const leerkrachtInput = document.getElementById('handmatigLeerkracht');
    const emailInput = document.getElementById('handmatigEmail');
    const opmerkingInput = document.getElementById('handmatigOpmerking');

    if (leerkrachtInput) leerkrachtInput.value = '';
    if (emailInput) emailInput.value = '';
    if (opmerkingInput) opmerkingInput.value = '';
    if (statusSelect) statusSelect.value = 'Geaccepteerd';

    if (kistSelect) {
        const materialen = Array.from(new Set([
            ...leskisten.map(k => k.naam || k.titel),
            ...reserveringen.map(r => r.kist),
            'mTiny', 'VR Brillen set 1 (4 items)', 'VR Brillen set 2 (4 items)', 'Greenscreenbox nr. 1', 'Greenscreenbox nr. 2', 'Greenscreenbox nr. 3',
            'Infento Talent Kit (groepsset)', 'Infento: discovery set (groepsset)', 'Lego Education Spike Essential (6 boxen)', 'Lego Education Spike Prime (6 boxen)',
            'Lego Education Bricq (2 items)', 'Micro:bit groepsset (20+ items)', 'Photon Robot', 'Dash Robot', '3d pennen groepsset (5 items)',
            '3D printer nr. 1', '3d printer nr. 2', 'Intelino groepsset (4 items)', 'Osmo pakket A (2 items)', 'Osmo pakket B (2 items)',
            'Sphero Indi groepsset (8 items)', 'Sphero Mini', 'Ozobot groepsset (12 items)', 'Beaverbot 1', 'Beaverbot 2', 'Easi scope (6 items) 1',
            'Virtuali-Tee', 'Duplo Coding Express', 'Kiene Klanken en vormen', 'Piximakey nr. 1', 'Piximakey nr. 2', 'Podcaststudio klein',
            'Podcaststudio groot', 'Plugo', 'Makey Makey', '4 iPads', 'N/A (Algemeen)'
        ].filter(Boolean))).sort((a, b) => a.localeCompare(b, 'nl'));

        kistSelect.innerHTML = '<option value="">-- Kies lesmateriaal of leskist --</option>' + 
            materialen.map(m => '<option value="' + m + '">' + m + '</option>').join('');

        kistSelect.onchange = function() {
            const gekozenKist = kistSelect.value;
            if (!periodeSelect) return;
            periodeSelect.innerHTML = '<option value="">-- Kies periode --</option>' + 
                periodes.map(p => {
                    const bezet = gekozenKist && typeof window.isKistGereserveerdInPeriode === 'function'
                        ? window.isKistGereserveerdInPeriode(gekozenKist, p.id)
                        : false;
                    const statusLabel = bezet ? ' ⚠️ (Al bezet)' : ' ✅ (Vrij)';
                    return `<option value="${p.id}">${p.naam}${statusLabel} (${window.formatteerDatumNL(p.start)} t/m ${window.formatteerDatumNL(p.eind)})</option>`;
                }).join('');
        };
    }

    if (schoolSelect) {
        schoolSelect.innerHTML = '<option value="">-- Kies school / locatie --</option>' + 
            scholen.map(s => '<option value="' + s.naam + '">' + s.naam + '</option>').join('');
    }

    if (periodeSelect) {
        periodeSelect.innerHTML = '<option value="">-- Kies periode --</option>' + 
            periodes.map(p => '<option value="' + p.id + '">' + p.naam + ' (' + window.formatteerDatumNL(p.start) + ' t/m ' + window.formatteerDatumNL(p.eind) + ')</option>').join('');
    }

    const modal = document.getElementById('modalHandmatigeReservering');
    if (modal) {
        modal.style.display = 'flex';
    }
};

window.slaHandmatigeReserveringOp = async function(event) {
    if (event && event.preventDefault) event.preventDefault();

    const kist = document.getElementById('handmatigKist')?.value;
    const leerkracht = document.getElementById('handmatigLeerkracht')?.value.trim();
    const email = document.getElementById('handmatigEmail')?.value.trim();
    const school = document.getElementById('handmatigSchool')?.value;
    const periodeId = document.getElementById('handmatigPeriode')?.value;
    const status = document.getElementById('handmatigStatus')?.value || 'Geaccepteerd';
    const opmerking = document.getElementById('handmatigOpmerking')?.value.trim();
    const btn = document.getElementById('btnOpslaanHandmatigeReservering');

    if (!kist || !leerkracht || !email || !school || !periodeId) {
        alert('⚠️ Vul alstublieft alle verplichte velden in (Materiaal, Naam, E-mail, School en Periode).');
        return;
    }

    if (typeof window.isKistGereserveerdInPeriode === 'function' && window.isKistGereserveerdInPeriode(kist, periodeId)) {
        if (!confirm(`⚠️ Let op: '${kist}' is in de gekozen periode al gereserveerd.\n\nWeet je zeker dat je als beheerder een extra handmatige reservering wilt opslaan voor deze periode?`)) {
            return;
        }
    }

    const origBtnText = btn ? btn.innerText : '';
    if (btn) {
        btn.innerText = '⏳ Bezig met opslaan...';
        btn.disabled = true;
    }

    const gekozenPeriodeObj = periodes.find(p => p.id == periodeId || String(p.id) === String(periodeId));
    const gekozenPeriodeNaam = gekozenPeriodeObj ? gekozenPeriodeObj.naam : `Periode ${periodeId} schooljaar 2026/2027`;

    const resObj = {
        id: Date.now(),
        kist: kist,
        leerkracht: leerkracht,
        aanvragerEmail: email,
        school: school,
        periodeId: parseInt(periodeId) || periodeId,
        periode: gekozenPeriodeNaam,
        periodeNaam: gekozenPeriodeNaam,
        status: status,
        toelichting: opmerking || '',
        opmerking: opmerking || '',
        aangevraagdOp: new Date().toISOString()
    };

    reserveringen.unshift(resObj);
    slaDataOp();

    if (window.renderBeheerdersTabellen) window.renderBeheerdersTabellen();
    if (window.updateKalenderEnLijst) window.updateKalenderEnLijst();
    if (window.renderMijnReserveringen) window.renderMijnReserveringen();
    if (window.renderStatistiekenTab) window.renderStatistiekenTab();

    if (window.addReserveringToCloud) {
        try {
            await window.addReserveringToCloud(resObj);
        } catch(e) {
            console.warn('Cloud opslag handmatige reservering waarschuwing:', e);
        }
    }

    if (btn) {
        btn.innerText = origBtnText;
        btn.disabled = false;
    }

    window.sluitAlleModals();
    alert('✅ Reservering voor ' + leerkracht + ' (' + kist + ') is succesvol toegevoegd en direct actief!');
};

// Start eventuele deep link routering bij het laden
document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.checkUrlReservationParam === 'function') {
        window.checkUrlReservationParam();
    }
    if (document.getElementById('emailTplOnderwerp') && typeof window.laadEmailTemplatesInAdmin === 'function') {
        window.laadEmailTemplatesInAdmin();
    }
    if (typeof window.importeerHistorischeReserveringen === 'function') {
        window.importeerHistorischeReserveringen();
    }
});

// Direct initiële import uitvoeren
if (typeof window.importeerHistorischeReserveringen === 'function') {
    window.importeerHistorischeReserveringen();
}

// ==========================================
// E-LEARNING INTERFACE & BEHEER FUNCTIES (CANVA DESIGN SCHOOL STIJL)
// ==========================================
window.filterElearning = function(cat) {
    window._actieveElearningCategorie = cat;
    const filterBtns = document.querySelectorAll('#elearningFilters .filter-btn');
    filterBtns.forEach(btn => {
        if (btn.innerText.includes(cat) || (cat === 'Alle' && btn.innerText.includes('Alle'))) {
            btn.classList.add('active');
            btn.style.background = '#8CC63F';
            btn.style.color = '#ffffff';
            btn.style.borderColor = 'transparent';
        } else {
            btn.classList.remove('active');
            btn.style.background = '#f1f5f9';
            btn.style.color = '#475569';
            btn.style.borderColor = '#cbd5e1';
        }
    });
    if (window.renderElearningGrid) window.renderElearningGrid();
};

window.zoekElearning = function(term) {
    window._actieveElearningZoekTerm = term;
    if (window.renderElearningGrid) window.renderElearningGrid();
};

window.renderElearningGrid = function() {
    const grid = document.getElementById('elearningGrid');
    if (!grid) return;
    
    const isBeheerder = typeof window.isCurrentAdmin === 'function' && window.isCurrentAdmin();
    let list = [...(elearningCursussen || [])];
    
    // Sluit dummy 102 altijd uit
    list = list.filter(c => c && String(c.id) !== '102' && !(c.titel === "Canva voor onderwijs: Hoe begin je met creëren met Canva?" && (!c.lessen || c.lessen.length === 0)));

    // Voor reguliere gebruikers (leerkrachten) worden verborgen cursussen (concept) niet getoond
    if (!isBeheerder) {
        list = list.filter(c => c.zichtbaar !== false);
    }
    
    if (window._actieveElearningCategorie && window._actieveElearningCategorie !== 'Alle') {
        list = list.filter(c => c.categorie === window._actieveElearningCategorie);
    }
    
    if (window._actieveElearningZoekTerm && window._actieveElearningZoekTerm.trim() !== '') {
        const q = window._actieveElearningZoekTerm.toLowerCase().trim();
        list = list.filter(c => 
            (c.titel && c.titel.toLowerCase().includes(q)) ||
            (c.omschrijving && c.omschrijving.toLowerCase().includes(q)) ||
            (c.categorie && c.categorie.toLowerCase().includes(q)) ||
            (c.niveau && c.niveau.toLowerCase().includes(q))
        );
    }
    
    if (list.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 50px 20px; background: white; border-radius: 16px; border: 1.5px dashed #cbd5e1;">
                <span style="font-size: 40px; display: block; margin-bottom: 12px;">🔍</span>
                <h3 style="font-size: 18px; color: #0f172a; margin-bottom: 6px;">Geen cursussen gevonden</h3>
                <p style="font-size: 14px; color: #64748b; margin-bottom: 16px;">Er zijn geen e-learning modules die voldoen aan je zoekcriteria.</p>
                <button onclick="window.filterElearning('Alle')" style="background: #8CC63F; color: white; border: none; padding: 8px 18px; border-radius: 10px; font-weight: 700; cursor: pointer;">Toon alle cursussen</button>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = list.map(c => {
        let thumbSrc = c.thumbnail && c.thumbnail.startsWith('data:image') ? c.thumbnail : (c.thumbnail || 'Verwonderlab.jpg');
        const lessenCount = (c.lessen && Array.isArray(c.lessen)) ? c.lessen.length : 0;
        
        // Bereken voortgang percentage voor deze cursus
        let totalActs = 0;
        let completedActs = 0;
        if (c.lessen && Array.isArray(c.lessen)) {
            c.lessen.forEach(l => {
                if (l.activiteiten && Array.isArray(l.activiteiten)) {
                    l.activiteiten.forEach(a => {
                        totalActs++;
                        if (elearningProgress && elearningProgress[a.id]) completedActs++;
                    });
                }
            });
        }
        const perc = totalActs > 0 ? Math.round((completedActs / totalActs) * 100) : 0;
        
        return `
            <div class="elearning-card">
                <div class="elearning-thumbnail-box" onclick="window.openCourseView(${c.id})" style="cursor: pointer;">
                    <img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(c.titel || 'Cursus')}" loading="lazy">
                    <div class="elearning-card-badges">
                        <span class="elearning-cat-badge">${escapeHtml(c.categorie || 'E-Learning')}</span>
                        <span class="elearning-dur-badge">⏱️ ${escapeHtml(c.duur || 'Zelfstudie')}</span>
                        ${c.zichtbaar === false ? `<span class="badge-draft-pill" style="font-size: 10.5px; padding: 2px 7px;">👁️‍🗨️ Concept</span>` : ''}
                    </div>
                </div>
                <div class="elearning-card-body">
                    <div class="elearning-meta-row">
                        <span>🎯 ${escapeHtml(c.niveau || 'Voor leerkrachten')}</span>
                        <span>•</span>
                        <span>⚡ ${lessenCount} lessen</span>
                    </div>
                    <h3 class="elearning-card-title" onclick="window.openCourseView(${c.id})" style="cursor: pointer;">${escapeHtml(c.titel || 'Naamloze cursus')}</h3>
                    <p class="elearning-card-desc">${escapeHtml(c.omschrijving || '')}</p>

                    ${totalActs > 0 ? `
                        <div style="margin-bottom: 14px;">
                            <div style="display: flex; justify-content: space-between; font-size: 11.5px; font-weight: 700; color: #64748b; margin-bottom: 5px;">
                                <span>Voortgang</span>
                                <span>${perc}% (${completedActs}/${totalActs})</span>
                            </div>
                            <div style="width: 100%; height: 6px; background: #f1f5f9; border-radius: 9999px; overflow: hidden;">
                                <div style="width: ${perc}%; height: 100%; background: ${perc === 100 ? '#16a34a' : '#8CC63F'}; transition: width 0.3s ease;"></div>
                            </div>
                        </div>
                    ` : ''}

                    <div class="elearning-card-footer">
                        <span class="elearning-author">
                            <span>👤</span> ${escapeHtml(c.auteur || 'Wonderwijs')}
                        </span>
                        <button type="button" class="btn-elearning-start" onclick="window.openCourseView(${c.id})">
                            <span>${perc > 0 ? 'Ga verder' : 'Start cursus'}</span> →
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
};

// ==========================================
// CANVA DESIGN SCHOOL LESSON HUB WEERGAVE
// ==========================================
window.vertaalTypeLabel = function(type) {
    if (!type) return 'Gids';
    const t = String(type).toLowerCase().trim();
    if (t === 'guide' || t === 'gids') return 'Gids';
    if (t === 'video') return 'Video';
    if (t === 'cheatsheet' || t === 'spiekbrief') return 'Spiekbrief';
    if (t === 'opdracht' || t === 'assignment') return 'Opdracht';
    if (t === 'pdf' || t === 'leskaart' || t === 'leskaart (pdf)') return 'Leskaart (PDF)';
    return type;
};

window.openCourseView = function(id) {
    const cursus = (elearningCursussen || []).find(c => c.id == id);
    if (!cursus) return;
    
    const isBeheerder = typeof window.isCurrentAdmin === 'function' && window.isCurrentAdmin();
    if (!isBeheerder && cursus.zichtbaar === false) {
        alert("Deze cursus is momenteel in voorbereiding en nog niet gepubliceerd voor leerkrachten.");
        return;
    }
    
    window._huidigeCursus = cursus;
    
    const overviewView = document.getElementById('elearningOverviewView');
    const hubView = document.getElementById('elearningCourseHubView');
    if (overviewView) overviewView.style.display = 'none';
    if (hubView) hubView.style.display = 'block';

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Header gegevens vullen
    const titleEl = document.getElementById('courseHubTitle');
    const descEl = document.getElementById('courseHubDesc');
    const badgesEl = document.getElementById('courseHubHeaderBadges');
    if (titleEl) titleEl.innerText = cursus.titel || '';
    if (descEl) descEl.innerText = cursus.omschrijving || '';
    if (badgesEl) {
        badgesEl.innerHTML = `
            <span style="background: #0f172a; color: white; font-size: 11.5px; font-weight: 700; padding: 4px 11px; border-radius: 9999px;">
                ${escapeHtml(cursus.categorie || 'E-Learning')}
            </span>
            <span style="background: rgba(140, 198, 63, 0.15); color: #3f6212; border: 1px solid rgba(140, 198, 63, 0.3); font-size: 11.5px; font-weight: 700; padding: 4px 11px; border-radius: 9999px;">
                🎯 ${escapeHtml(cursus.niveau || 'Beginner')}
            </span>
            ${cursus.zichtbaar === false ? `
                <span class="badge-draft-pill" style="font-size: 11.5px; padding: 4px 11px;">
                    👁️‍🗨️ Verborgen voor leerkrachten (Concept)
                </span>
            ` : ''}
        `;
    }

    // Linker kolom: Lessen Accordion Lijst
    const lessonsListEl = document.getElementById('courseHubLessonsList');
    if (lessonsListEl) {
        const lessen = Array.isArray(cursus.lessen) ? cursus.lessen : [];
        if (lessen.length === 0) {
            lessonsListEl.innerHTML = `
                <div style="background: white; border: 1.5px dashed #cbd5e1; border-radius: 16px; padding: 30px; text-align: center; color: #64748b;">
                    Nog geen lessen toegevoegd aan deze cursus.
                </div>
            `;
        } else {
            // Zoek de eerste les die nog NIET voltooid is om direct geopend te tonen
            const firstIncompleteIdx = lessen.findIndex(les => {
                const acts = Array.isArray(les.activiteiten) ? les.activiteiten : [];
                return acts.length > 0 && !acts.every(act => elearningProgress && elearningProgress[act.id]);
            });
            const defaultOpenIdx = firstIncompleteIdx !== -1 ? firstIncompleteIdx : 0;

            lessonsListEl.innerHTML = lessen.map((les, lIdx) => {
                const isActive = lIdx === defaultOpenIdx;
                const activiteiten = Array.isArray(les.activiteiten) ? les.activiteiten : [];

                const doneCount = activiteiten.filter(act => elearningProgress && elearningProgress[act.id]).length;
                const isLessonDone = activiteiten.length > 0 && doneCount === activiteiten.length;

                const actHtml = activiteiten.map(act => {
                    const isDone = elearningProgress && elearningProgress[act.id];
                    let iconSym = '📋';
                    if (act.type === 'video') iconSym = '▶';
                    else if (act.type === 'cheatsheet') iconSym = '📖';
                    else if (act.type === 'opdracht') iconSym = '✏️';
                    else if (act.type === 'pdf' || act.pdfUrl) iconSym = '📄';

                    return `
                        <div class="canva-activity-card ${isDone ? 'completed' : ''}" onclick="window.openCanvaActivity(${cursus.id}, '${les.id}', '${act.id}')">
                            <div class="canva-activity-info">
                                <span class="canva-activity-title">${escapeHtml(act.titel || 'Activiteit')}</span>
                                <span class="canva-activity-subtitle">
                                    <span>${escapeHtml(window.vertaalTypeLabel(act.typeLabel || act.type))}</span>
                                    ${act.duur ? `<span>• ⏱️ ${escapeHtml(act.duur)}</span>` : ''}
                                    ${isDone ? `<span class="canva-activity-done-badge" onclick="window.toggleActivityStatusFromHub(${cursus.id}, '${les.id}', '${act.id}', event)" title="Klik om afronding van dit onderdeel ongedaan te maken">✓ Afgerond <span class="undo-hint">(ongedaan maken)</span></span>` : ''}
                                </span>
                            </div>
                            <div class="canva-activity-action-btn ${isDone ? 'completed' : ''}" onclick="window.toggleActivityStatusFromHub(${cursus.id}, '${les.id}', '${act.id}', event)" title="${isDone ? 'Klik om afronding van dit onderdeel ongedaan te maken' : 'Markeer als afgerond'}">
                                <span>${isDone ? '✓' : iconSym}</span>
                            </div>
                        </div>
                    `;
                }).join('');

                return `
                    <div class="canva-lesson-accordion ${isActive ? 'active' : ''} ${isLessonDone ? 'completed-lesson' : ''}" id="accordion_les_${lIdx}">
                        <div class="canva-lesson-header" onclick="window.toggleCanvaLesson(${lIdx})">
                            <div class="canva-lesson-icon-box ${isLessonDone ? 'completed' : ''}">
                                <span>${isLessonDone ? '✓' : (les.icoon || '📚')}</span>
                            </div>
                            <div class="canva-lesson-title-area">
                                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 2px;">
                                    <span class="canva-lesson-tag">Les ${les.nummer || (lIdx + 1)}</span>
                                    ${isLessonDone ? `<span class="canva-lesson-completed-badge">✓ Voltooid</span>` : (doneCount > 0 ? `<span class="canva-lesson-progress-badge">${doneCount}/${activiteiten.length} afgerond</span>` : '')}
                                </div>
                                <h3 class="canva-lesson-title">${escapeHtml(les.titel || '')}</h3>
                            </div>
                            <div class="canva-lesson-chevron">▼</div>
                        </div>
                        <div class="canva-lesson-body">
                            ${les.beschrijving ? `<p class="canva-lesson-desc">${escapeHtml(les.beschrijving)}</p>` : ''}
                            <div class="canva-activity-list">
                                ${actHtml}
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }
    }

    // Rechter kolom: Certificaat, Statistieken & Key Skills
    const sidebarEl = document.getElementById('courseHubSidebar');
    if (sidebarEl) {
        let totalActs = 0;
        let completedActs = 0;
        const allActIds = [];
        if (cursus.lessen && Array.isArray(cursus.lessen)) {
            cursus.lessen.forEach(l => {
                if (l.activiteiten && Array.isArray(l.activiteiten)) {
                    l.activiteiten.forEach(a => {
                        totalActs++;
                        allActIds.push(a.id);
                        if (elearningProgress && elearningProgress[a.id]) completedActs++;
                    });
                }
            });
        }
        const isCertEarned = totalActs > 0 && completedActs >= totalActs;
        const perc = totalActs > 0 ? Math.round((completedActs / totalActs) * 100) : 0;
        const lessenCount = Array.isArray(cursus.lessen) ? cursus.lessen.length : 0;

        // BEREKEN LIVE AANTAL LEERKRACHTEN DIE DEZE SPECIFIEKE CURSUS HEBBEN BEHAALD
        const voltooideCollegaEmails = new Set();
        const liveMedewerkers = Array.isArray(window.alleMedewerkersVoortgang) ? window.alleMedewerkersVoortgang : [];
        liveMedewerkers.forEach(mw => {
            if (!mw || !mw.voortgang || typeof mw.voortgang !== 'object') return;
            const mwEmail = (mw.email || mw._id || '').trim().toLowerCase();
            if (!mwEmail) return;
            if (allActIds.length > 0 && allActIds.every(id => mw.voortgang[id] === true)) {
                voltooideCollegaEmails.add(mwEmail);
            }
        });
        if (isCertEarned) {
            const curEmail = (localStorage.getItem('ww_huidige_email') || '').trim().toLowerCase();
            if (curEmail) voltooideCollegaEmails.add(curEmail);
        }
        const liveCount = voltooideCollegaEmails.size;
        let liveTekst = 'Nog geen leerkrachten afgerond';
        if (liveCount === 1) liveTekst = '<strong>1</strong> leerkracht afgerond';
        else if (liveCount > 1) liveTekst = `<strong>${liveCount}</strong> leerkrachten afgerond`;

        const skillsArr = Array.isArray(cursus.keySkills) && cursus.keySkills.length > 0
            ? cursus.keySkills
            : ['Canva Education', 'Lesontwerp', 'Didactiek', 'Samenwerken', 'Klasbeheer'];

        sidebarEl.innerHTML = `
            <!-- Certificaat Kaart -->
            <div class="canva-cert-card">
                <div class="canva-cert-preview ${isCertEarned ? 'earned' : ''}">
                    <span class="canva-cert-badge">${isCertEarned ? '🏆' : '🔒'}</span>
                    <div class="canva-cert-title">${escapeHtml(cursus.certificaatTitel || 'Certificaat')}</div>
                    <span class="canva-cert-sub">${isCertEarned ? 'Wonderwijs Digital Academy' : (totalActs > 0 ? `Nog ${totalActs - completedActs} van ${totalActs} onderdelen te gaan` : 'Volg alle lessen om te behalen')}</span>
                </div>
                <button type="button" class="btn-canva-cert ${isCertEarned ? 'earned' : ''}" ${isCertEarned ? `onclick="window.openCertificaatModal(${cursus.id})"` : 'disabled style="opacity: 0.6; cursor: not-allowed; background: #f1f5f9; color: #64748b; border-color: #cbd5e1;"'}>
                    <span>${isCertEarned ? '🎓 Certificaat Bekijken & Printen' : `🔒 Certificaat vergrendeld (${completedActs}/${totalActs})`}</span>
                </button>
                <div class="canva-learner-counter" id="courseHubLiveCompletedCount">
                    <span>👥</span>
                    <span id="courseHubLiveCompletedText">${liveTekst}</span>
                </div>
            </div>

            <!-- Cursus Statistieken -->
            <div class="canva-stats-card">
                <div style="font-size: 13.5px; font-weight: 800; color: #0f172a; margin-bottom: 2px;">
                    Cursus Details &amp; Voortgang
                </div>

                <div style="margin-bottom: 8px;">
                    <div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; color: #64748b; margin-bottom: 6px;">
                        <span>Voortgang</span>
                        <span style="color: ${isCertEarned ? '#16a34a' : '#0f172a'};">${perc}% (${completedActs}/${totalActs})</span>
                    </div>
                    <div style="width: 100%; height: 7px; background: #f1f5f9; border-radius: 9999px; overflow: hidden;">
                        <div style="width: ${perc}%; height: 100%; background: ${isCertEarned ? '#16a34a' : '#8CC63F'}; transition: width 0.3s ease;"></div>
                    </div>
                </div>

                <div class="canva-stat-row">
                    <div class="canva-stat-icon">⏱️</div>
                    <div>
                        <div style="font-size: 11px; color: #64748b; font-weight: 500;">Tijdsduur</div>
                        <div>${escapeHtml(cursus.duur || '1 u 4 m')}</div>
                    </div>
                </div>

                <div class="canva-stat-row">
                    <div class="canva-stat-icon">⚡</div>
                    <div>
                        <div style="font-size: 11px; color: #64748b; font-weight: 500;">Inhoud</div>
                        <div>${lessenCount} lessen (${totalActs} onderdelen)</div>
                    </div>
                </div>

                <div class="canva-stat-row">
                    <div class="canva-stat-icon">📊</div>
                    <div>
                        <div style="font-size: 11px; color: #64748b; font-weight: 500;">Niveau</div>
                        <div>${escapeHtml(cursus.niveau || 'Beginner')}</div>
                    </div>
                </div>

                <div class="canva-skills-wrapper">
                    <h4 class="canva-skills-label">Kernvaardigheden</h4>
                    <div class="canva-skills-pills">
                        ${skillsArr.map(sk => `<span class="canva-skill-pill">${escapeHtml(sk)}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
    }
};

window.sluitCourseHub = function() {
    const overviewView = document.getElementById('elearningOverviewView');
    const hubView = document.getElementById('elearningCourseHubView');
    if (overviewView) overviewView.style.display = 'block';
    if (hubView) hubView.style.display = 'none';
    if (window.renderElearningGrid) window.renderElearningGrid();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.toggleCanvaLesson = function(lIdx) {
    const accordion = document.getElementById(`accordion_les_${lIdx}`);
    if (accordion) {
        accordion.classList.toggle('active');
    }
};

// ==============================================================
// SANITIZER VOOR CONSISTENTE LESLETTERTYPEN (PLUS JAKARTA SANS)
// ==============================================================
window.saniteerLesHtml = function(html) {
    if (!html) return '';
    let res = String(html);
    // Verwijder inline font-family ongeacht quotes of !important
    res = res.replace(/font-family\s*:\s*[^;'"]+;?/gi, '');
    res = res.replace(/font-family\s*:\s*['"][^'"]+['"];?/gi, '');
    res = res.replace(/font\s*:\s*[^;'"]+;?/gi, '');
    // Verwijder afwijkende inline font-sizes van geplakte Word/Canva teksten
    res = res.replace(/font-size\s*:\s*[^;'"]+;?/gi, '');
    // Verwijder verouderde HTML font tags
    res = res.replace(/<font\b[^>]*>/gi, '');
    res = res.replace(/<\/font>/gi, '');
    // Ruim lege style attributen op
    res = res.replace(/style\s*=\s*["']\s*;?\s*["']/gi, '');
    return res;
};

// ==========================================
// IN-PORTAL CANVA IMMERSIVE LESSPELER & GIDS
// ==========================================
window.openCanvaActivity = function(cursusId, lesId, actId) {
    const cursus = (elearningCursussen || []).find(c => c.id == cursusId);
    if (!cursus || !cursus.lessen) return;
    
    let activeLes = null;
    let activeAct = null;
    cursus.lessen.forEach(l => {
        if (l.id === lesId || String(l.nummer) === String(lesId)) {
            activeLes = l;
            if (l.activiteiten) {
                const found = l.activiteiten.find(a => a.id === actId);
                if (found) activeAct = found;
            }
        }
    });

    if (!activeAct) return;

    window._activePlayerInfo = {
        cursusId: cursusId,
        lesId: lesId,
        actId: actId,
        cursus: cursus,
        les: activeLes,
        act: activeAct
    };

    // Realtime activiteit registreren in cloud voor Microsoft 365 werknemer
    const userEmail = localStorage.getItem('ww_huidige_email');
    if (userEmail && typeof window.saveUserElearningProgressToCloud === 'function') {
        window.saveUserElearningProgressToCloud(userEmail, elearningProgress, cursusId, lesId, actId, activeAct.titel);
    }

    const modal = document.getElementById('elearningPlayerModal');
    if (!modal) return;

    // 1. Topbar
    const bannerTitle = document.getElementById('playerTopBannerTitle');
    if (bannerTitle) bannerTitle.innerText = `${cursus.titel || 'Canva'} • ${activeLes.titel || ''}`;

    const finishBtn = document.getElementById('btnFinishLesson');
    const finishBtnText = document.getElementById('btnFinishLessonText');
    const isDone = elearningProgress && elearningProgress[actId];
    if (finishBtn) {
        if (isDone) {
            finishBtn.classList.add('completed');
            if (finishBtnText) finishBtnText.innerHTML = '✓ Les afgerond';
            finishBtn.title = 'Klik om deze les weer als nog niet afgerond te markeren';
        } else {
            finishBtn.classList.remove('completed');
            if (finishBtnText) finishBtnText.innerHTML = 'Les afronden';
            finishBtn.title = 'Markeer deze les als afgerond';
        }
        finishBtn.onmouseenter = () => {
            if (finishBtn.classList.contains('completed') && finishBtnText) {
                finishBtnText.innerHTML = '✕ Afronding herroepen';
            }
        };
        finishBtn.onmouseleave = () => {
            if (finishBtn.classList.contains('completed') && finishBtnText) {
                finishBtnText.innerHTML = '✓ Les afgerond';
            }
        };
    }

    // 2. Linker kolom
    const sbLessonNum = document.getElementById('playerSidebarLessonNum');
    const sbLessonTitle = document.getElementById('playerSidebarLessonTitle');
    const sbActList = document.getElementById('playerSidebarActList');

    const totalLessen = cursus.lessen.length;
    const lesNum = activeLes.nummer || 1;
    if (sbLessonNum) sbLessonNum.innerText = `Les ${lesNum} van ${totalLessen}`;
    if (sbLessonTitle) sbLessonTitle.innerText = activeLes.titel || '';

    if (sbActList && Array.isArray(activeLes.activiteiten)) {
        sbActList.innerHTML = activeLes.activiteiten.map((a, aIdx) => {
            const isCurrent = a.id === actId;
            const aDone = elearningProgress && elearningProgress[a.id];
            return `
                <div class="canva-reader-act-card ${isCurrent ? 'active' : ''} ${aDone ? 'completed' : ''}" onclick="window.openCanvaActivity(${cursusId}, '${activeLes.id}', '${a.id}')">
                    <span class="canva-reader-act-num">${aDone ? '✓' : (aIdx + 1)}</span>
                    <div class="canva-reader-act-info">
                        <div class="canva-reader-act-name">${escapeHtml(a.titel || 'Onderdeel')}</div>
                        <div class="canva-reader-act-type">${escapeHtml(window.vertaalTypeLabel(a.typeLabel || a.type))}</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // 3. Middelste kolom (Artikel)
    const pillEl = document.getElementById('playerGuidePill');
    const mainTitleEl = document.getElementById('playerMainTitle');
    const metaDurEl = document.getElementById('playerMetaDuration');
    const metaLvlEl = document.getElementById('playerMetaLevel');
    const subtitleEl = document.getElementById('playerSubtitle');
    const learnCardEl = document.getElementById('playerLearnCard');
    const learnListEl = document.getElementById('playerLearnList');
    const bodyEl = document.getElementById('playerActivityBody');

    if (pillEl) pillEl.innerText = window.vertaalTypeLabel(activeAct.typeLabel || activeAct.type);
    if (mainTitleEl) mainTitleEl.innerText = activeAct.titel || '';
    if (metaDurEl) metaDurEl.innerText = `⏱️ ${activeAct.duur || '4 min'}`;
    if (metaLvlEl) metaLvlEl.innerText = `📊 ${activeAct.niveau || cursus.niveau || 'Beginner'}`;
    
    const introText = activeAct.ondertitel || activeLes.beschrijving || '';
    if (subtitleEl) {
        subtitleEl.innerText = introText;
        subtitleEl.style.display = introText ? 'block' : 'none';
    }

    // "Wat ga je leren"
    let learnGoals = activeAct.leerdoelen || activeAct.whatYoullLearn || [];
    if (typeof learnGoals === 'string') {
        learnGoals = learnGoals.split('\n').map(s => s.trim().replace(/^[-•*]\s*/, '')).filter(Boolean);
    }
    if (learnCardEl && learnListEl) {
        const lTitle = learnCardEl.querySelector('.canva-learn-title');
        if (lTitle) lTitle.innerText = 'Wat ga je leren';
        const lToggle = document.getElementById('playerLearnToggleBtn');
        if (lToggle) lToggle.innerHTML = 'Minder tonen ⌃';

        if (Array.isArray(learnGoals) && learnGoals.length > 0) {
            learnCardEl.style.display = 'block';
            learnListEl.innerHTML = learnGoals.map(g => `<li>${escapeHtml(g)}</li>`).join('');
        } else {
            learnCardEl.style.display = 'none';
        }
    }

    // Render body
    if (bodyEl) {
        if (activeAct.pdfUrl) {
            window.renderElearningPdfViewer(activeAct.pdfUrl, bodyEl, activeAct.titel || 'Leskaart');
        } else {
            let contentHtml = '';
            if (activeAct.type === 'video' && activeAct.videoUrl) {
                let vUrl = activeAct.videoUrl.trim();
                const match = vUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))((\w|-){11})/);
                if (match && match[1]) {
                    vUrl = `https://www.youtube-nocookie.com/embed/${match[1]}?rel=0&autoplay=1`;
                }
                contentHtml += `
                    <div style="position: relative; width: 100%; aspect-ratio: 16/9; border-radius: 14px; overflow: hidden; margin-bottom: 24px; box-shadow: 0 8px 24px rgba(0,0,0,0.1); background: #000;">
                        <iframe src="${vUrl}" allowfullscreen allow="autoplay" style="width: 100%; height: 100%; border: none;"></iframe>
                    </div>
                `;
            }

            let rawContent = activeAct.inhoudHtml || `<p>${escapeHtml(activeAct.beschrijving || 'Geen uitgebreide tekst beschikbaar.')}</p>`;
            // Grondige lettertype & opmaak sanitatie zodat alle lessen in uniform Ubuntu staan
            contentHtml += window.saniteerLesHtml(rawContent);
            bodyEl.innerHTML = contentHtml;

            // Maak alle afbeeldingen in de les klikbaar voor lightbox vergroting en laad eventueel geoffloade media
            bodyEl.querySelectorAll('img').forEach(async (img) => {
                img.style.cursor = 'zoom-in';
                const rawSrc = img.getAttribute('src') || '';
                const mediaId = img.getAttribute('data-media-id') || (rawSrc.startsWith('elearning-media:') ? rawSrc.replace('elearning-media:', '') : null);
                if (mediaId) {
                    let loadedSrc = null;
                    if (typeof AttachmentStore !== 'undefined' && AttachmentStore.getFile) {
                        loadedSrc = await AttachmentStore.getFile(mediaId);
                    }
                    if (loadedSrc) {
                        img.src = loadedSrc;
                    } else if (window.firestoreDb && window.firestoreGetDoc && window.firestoreDoc) {
                        try {
                            const snap = await window.firestoreGetDoc(window.firestoreDoc(window.firestoreDb, "elearning_media", mediaId));
                            if (snap.exists() && snap.data() && snap.data().data) {
                                img.src = snap.data().data;
                                if (typeof AttachmentStore !== 'undefined' && AttachmentStore.setFile) {
                                    AttachmentStore.setFile(mediaId, { id: mediaId, data: snap.data().data });
                                }
                            }
                        } catch(e) {}
                    }
                }
                if (!img.getAttribute('onclick')) {
                    img.addEventListener('click', () => window.openImageLightbox(img.src, img.alt || 'Afbeelding'));
                }
            });
        }
    }

    // Modal openen en scrollpositie resetten
    modal.style.display = 'flex';
    const mainArea = document.getElementById('canvaReaderMainArea');
    if (mainArea) mainArea.scrollTop = 0;
};

window.renderElearningPdfViewer = async function(pdfUrl, containerEl, title) {
    if (!containerEl || !pdfUrl) return;
    const renderId = Date.now() + '_' + Math.random();
    window._activeElearningPdfRenderId = renderId;

    if (pdfUrl.includes('Knippen kopiëren plakken')) { pdfUrl = pdfUrl.replace('Knippen kopiëren plakken', 'Knippen kopie\u0308ren plakken'); }
    if (pdfUrl.startsWith('E-Learning/Microsoft-leerlijn/')) {
        pdfUrl = pdfUrl.replace('E-Learning/Microsoft-leerlijn/', 'Microsoft leerlijn/');
    }
    const encodedUrl = encodeURI(pdfUrl);

    containerEl.innerHTML = `
        <div id="elearningPdfStatus" style="font-size: 13px; color: #64748b; padding: 12px 0; text-align: center;">Leskaart wordt geladen... ⏳</div>
        <div id="elearningPdfPages" style="display: flex; flex-direction: column; align-items: center; gap: 18px;"></div>
    `;

    const pagesWrap = document.getElementById('elearningPdfPages');
    const statusEl = document.getElementById('elearningPdfStatus');

    if (window.pdfjsLib) {
        try {
            if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
                window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            }
            const loadingTask = window.pdfjsLib.getDocument({
                url: encodedUrl,
                cMapUrl: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/cmaps/',
                cMapPacked: true
            });
            const pdfDoc = await loadingTask.promise;
            if (window._activeElearningPdfRenderId !== renderId) return;

            const numPages = pdfDoc.numPages || 1;
            if (statusEl) statusEl.style.display = 'none';

            const targetWidth = Math.min((containerEl.clientWidth || 780) - 8, 860);
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            for (let p = 1; p <= numPages; p++) {
                if (window._activeElearningPdfRenderId !== renderId) return;
                const page = await pdfDoc.getPage(p);
                const baseViewport = page.getViewport({ scale: 1 });
                const scale = targetWidth / baseViewport.width;
                const viewport = page.getViewport({ scale: scale * dpr });

                const pageCard = document.createElement('div');
                pageCard.style.cssText = 'width: 100%; max-width: 860px; background: #ffffff; border: 1.5px solid #e2e8f0; border-radius: 14px; overflow: hidden; box-shadow: 0 6px 20px rgba(15, 23, 42, 0.06);';

                const canvas = document.createElement('canvas');
                canvas.width = viewport.width;
                canvas.height = viewport.height;
                canvas.style.cssText = 'width: 100%; height: auto; display: block;';
                pageCard.appendChild(canvas);
                pagesWrap.appendChild(pageCard);

                const ctx = canvas.getContext('2d');
                await page.render({ canvasContext: ctx, viewport: viewport }).promise;
            }
            return;
        } catch (err) {
            console.warn('PDF.js fout bij laden leskaart:', err);
            if (window._activeElearningPdfRenderId !== renderId) return;
            if (statusEl) statusEl.innerText = 'Bestand nog niet beschikbaar op server';
            if (pagesWrap) {
                pagesWrap.innerHTML = `
                    <div style="width: 100%; max-width: 720px; background: #fffbeb; border: 1.5px solid #fde68a; border-radius: 14px; padding: 24px; text-align: left; color: #78350f;">
                        <div style="font-size: 16px; font-weight: 700; margin-bottom: 8px;">📄 Deze PDF-leskaart staat nog niet op GitHub / Vercel</div>
                        <p style="margin: 0 0 10px 0; font-size: 14px; line-height: 1.5;">De browser kon het bestand <code>${escapeHtml(pdfUrl)}</code> niet vinden (404).</p>
                        <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #92400e;">Tip: Upload de map <strong>E-Learning/Microsoft-leerlijn/</strong> (78 PDF's) via <strong>git push</strong> in Terminal of GitHub Desktop (via de GitHub-website geldt een limiet van 25 MB per upload).</p>
                    </div>
                `;
            }
            return;
        }
    }

    // Fallback naar directe browser iframe als PDF.js niet beschikbaar is
    if (window._activeElearningPdfRenderId !== renderId) return;
    if (statusEl) statusEl.innerText = 'PDF-weergave';
    if (pagesWrap) {
        pagesWrap.innerHTML = `
            <iframe src="${escapeHtml(encodedUrl)}#toolbar=1&navpanes=0&view=FitH" style="width: 100%; height: 78vh; min-height: 560px; border: 1.5px solid #e2e8f0; border-radius: 14px; background: #ffffff;"></iframe>
        `;
    }
};

window.toggleLearnCard = function() {
    const list = document.getElementById('playerLearnList');
    const btn = document.getElementById('playerLearnToggleBtn');
    if (!list || !btn) return;
    if (list.style.display === 'none') {
        list.style.display = 'block';
        btn.innerHTML = 'Minder tonen ⌃';
    } else {
        list.style.display = 'none';
        btn.innerHTML = 'Meer tonen ⌄';
    }
};

window.openImageLightbox = function(src, caption = '') {
    const modal = document.getElementById('imageLightboxModal');
    const img = document.getElementById('lightboxImage');
    const cap = document.getElementById('lightboxCaption');
    if (img) img.src = src;
    if (cap) cap.innerText = caption || '';
    if (modal) modal.style.display = 'flex';
};

window.closeImageLightbox = function(event) {
    if (event && event.target && event.target.tagName === 'IMG') return;
    const modal = document.getElementById('imageLightboxModal');
    if (modal) modal.style.display = 'none';
};

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const lb = document.getElementById('imageLightboxModal');
        if (lb && lb.style.display !== 'none') {
            lb.style.display = 'none';
        }
    }
});

window.toggleCanvaReaderSidebar = function() {
    const overlay = document.getElementById('elearningPlayerModal');
    if (overlay) {
        overlay.classList.toggle('sidebar-collapsed');
    }
    const sb = document.getElementById('canvaReaderSidebarLeft');
    if (sb && window.innerWidth <= 992) {
        sb.classList.toggle('mobile-open');
    }
};
// Alias voor backward compatibility
window.toggleCanvaReaderMobileMenu = window.toggleCanvaReaderSidebar;

window.sluitActivityPlayer = function() {
    const modal = document.getElementById('elearningPlayerModal');
    if (modal) {
        const ifr = modal.querySelector('iframe');
        if (ifr) ifr.src = '';
        modal.style.display = 'none';
        modal.classList.remove('sidebar-collapsed');
    }
    const lb = document.getElementById('imageLightboxModal');
    if (lb) lb.style.display = 'none';
};

window.toggleCompleteCurrentActivity = async function() {
    if (!window._activePlayerInfo || !window._activePlayerInfo.actId) return;
    const actId = window._activePlayerInfo.actId;
    const cursusId = window._activePlayerInfo.cursusId;
    const lesId = window._activePlayerInfo.lesId;
    const actTitle = (window._activePlayerInfo.act && window._activePlayerInfo.act.titel) ? window._activePlayerInfo.act.titel : '';
    
    if (!elearningProgress) elearningProgress = {};
    const currentlyDone = !!elearningProgress[actId];

    const finishBtn = document.getElementById('btnFinishLesson');
    const finishBtnText = document.getElementById('btnFinishLessonText');
    const sbCard = document.querySelector(`.canva-reader-act-card.active`);

    if (currentlyDone) {
        // AFRONDING ONGEDIKT MAKEN (UITZETTEN)
        delete elearningProgress[actId];
        slaGebruikerElearningProgressOp(elearningProgress);

        if (finishBtn) {
            finishBtn.classList.remove('completed');
            if (finishBtnText) finishBtnText.innerHTML = 'Les afronden';
            finishBtn.title = 'Markeer deze les als afgerond';
        }

        if (sbCard) {
            sbCard.classList.remove('completed');
            const numEl = sbCard.querySelector('.canva-reader-act-num');
            if (numEl) {
                const parent = sbCard.parentNode;
                const idx = parent ? (Array.from(parent.children).indexOf(sbCard) + 1) : 1;
                numEl.innerText = idx;
            }
        }

        if (window._huidigeCursus && typeof window.openCourseView === 'function') {
            window.openCourseView(window._huidigeCursus.id);
        }
        if (typeof window.renderElearningGrid === 'function') {
            window.renderElearningGrid();
        }

        const email = localStorage.getItem('ww_huidige_email');
        if (typeof window.saveUserElearningProgressToCloud === 'function') {
            try {
                await window.saveUserElearningProgressToCloud(email, elearningProgress, cursusId, lesId, actId, actTitle);
            } catch(e) {
                console.warn("Fout bij synchroniseren voortgang:", e);
            }
        }

        window.toonToastFeedback('↩️ Afronding van deze les is ongedaan gemaakt.');
    } else {
        // LES AFRONDEN (AANZETTEN)
        elearningProgress[actId] = true;
        slaGebruikerElearningProgressOp(elearningProgress);

        if (finishBtn) {
            finishBtn.classList.add('completed');
            if (finishBtnText) finishBtnText.innerHTML = '✓ Afgerond';
            finishBtn.title = 'Klik om afronding van deze les ongedaan te maken';
        }

        if (sbCard) {
            sbCard.classList.add('completed');
            const numEl = sbCard.querySelector('.canva-reader-act-num');
            if (numEl) numEl.innerText = '✓';
        }

        if (window._huidigeCursus && typeof window.openCourseView === 'function') {
            window.openCourseView(window._huidigeCursus.id);
        }
        if (typeof window.renderElearningGrid === 'function') {
            window.renderElearningGrid();
        }

        // Toon feestelijke pop-up
        window.openLesAfgerondModal();

        const email = localStorage.getItem('ww_huidige_email');
        if (typeof window.saveUserElearningProgressToCloud === 'function') {
            try {
                await window.saveUserElearningProgressToCloud(email, elearningProgress, cursusId, lesId, actId, actTitle);
            } catch(e) {
                console.warn("Fout bij opslaan e-learning voortgang in cloud:", e);
            }
        }
    }
};

window.toggleActivityStatusFromHub = async function(cursusId, lesId, actId, evt) {
    if (evt) evt.stopPropagation();
    if (!elearningProgress) elearningProgress = {};

    const wasDone = !!elearningProgress[actId];
    if (wasDone) {
        delete elearningProgress[actId];
        window.toonToastFeedback('↩️ Lesonderdeel weer gemarkeerd als nog niet afgerond.');
    } else {
        elearningProgress[actId] = true;
        window.toonToastFeedback('✅ Lesonderdeel gemarkeerd als afgerond!');
    }

    slaGebruikerElearningProgressOp(elearningProgress);
    if (typeof window.openCourseView === 'function') {
        window.openCourseView(cursusId);
    }
    if (typeof window.renderElearningGrid === 'function') {
        window.renderElearningGrid();
    }

    const email = localStorage.getItem('ww_huidige_email');
    if (typeof window.saveUserElearningProgressToCloud === 'function') {
        try {
            await window.saveUserElearningProgressToCloud(email, elearningProgress, cursusId, lesId, actId);
        } catch(e) {}
    }
};

window.updateLiveCourseHubCounter = function() {
    const counterText = document.getElementById('courseHubLiveCompletedText');
    if (!counterText || !window._huidigeCursus) return;
    const cursus = window._huidigeCursus;
    const allActIds = [];
    if (cursus.lessen && Array.isArray(cursus.lessen)) {
        cursus.lessen.forEach(l => {
            if (l.activiteiten && Array.isArray(l.activiteiten)) {
                l.activiteiten.forEach(a => allActIds.push(a.id));
            }
        });
    }
    const voltooideCollegaEmails = new Set();
    const liveMedewerkers = Array.isArray(window.alleMedewerkersVoortgang) ? window.alleMedewerkersVoortgang : [];
    liveMedewerkers.forEach(mw => {
        if (!mw || !mw.voortgang || typeof mw.voortgang !== 'object') return;
        const mwEmail = (mw.email || mw._id || '').trim().toLowerCase();
        if (!mwEmail) return;
        if (allActIds.length > 0 && allActIds.every(id => mw.voortgang[id] === true)) {
            voltooideCollegaEmails.add(mwEmail);
        }
    });

    let totalActs = allActIds.length;
    let completedActs = 0;
    allActIds.forEach(id => {
        if (elearningProgress && elearningProgress[id]) completedActs++;
    });
    const isCertEarned = totalActs > 0 && completedActs >= totalActs;
    if (isCertEarned) {
        const curEmail = (localStorage.getItem('ww_huidige_email') || '').trim().toLowerCase();
        if (curEmail) voltooideCollegaEmails.add(curEmail);
    }

    const liveCount = voltooideCollegaEmails.size;
    let liveTekst = 'Nog geen leerkrachten afgerond';
    if (liveCount === 1) liveTekst = '<strong>1</strong> leerkracht afgerond';
    else if (liveCount > 1) liveTekst = `<strong>${liveCount}</strong> leerkrachten afgerond`;
    counterText.innerHTML = liveTekst;
};

window.toonToastFeedback = function(message) {
    let toast = document.getElementById('wwFeedbackToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'wwFeedbackToast';
        toast.style.cssText = `
            position: fixed;
            bottom: 24px;
            left: 50%;
            transform: translateX(-50%) translateY(20px);
            background: #0f172a;
            color: #ffffff;
            padding: 12px 24px;
            border-radius: 9999px;
            font-size: 13.5px;
            font-weight: 700;
            box-shadow: 0 10px 30px rgba(0,0,0,0.25);
            z-index: 999999;
            opacity: 0;
            transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
            pointer-events: none;
            display: flex;
            align-items: center;
            gap: 8px;
        `;
        document.body.appendChild(toast);
    }
    toast.innerHTML = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    clearTimeout(window._toastTimeout);
    window._toastTimeout = setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
    }, 2800);
};

window.renderAdminMedewerkersVoortgang = function() {
    const tbody = document.getElementById('adminMedewerkersVoortgangBody');
    if (!tbody) return;

    const list = Array.isArray(window.alleMedewerkersVoortgang) ? window.alleMedewerkersVoortgang : [];
    if (list.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; color: #64748b; padding: 32px 16px;">
                    <div style="font-size: 26px; margin-bottom: 6px;">🎓</div>
                    <strong style="color: #0f172a; font-size: 14px;">Nog geen medewerkersactiviteit in de cloud</strong>
                    <p style="margin: 4px 0 0 0; font-size: 12.5px; color: #94a3b8;">Zodra een collega inlogt met zijn of haar Microsoft account en een e-learning les bekijkt of afrondt, verschijnt de voortgang hier realtime.</p>
                </td>
            </tr>
        `;
        return;
    }

    // Sorteer op meest recente activiteit bovenaan
    const gesorteerd = [...list].sort((a, b) => {
        const tA = (a.laatsteActiviteit && a.laatsteActiviteit.tijdstip) || a.laatsteUpdate || '';
        const tB = (b.laatsteActiviteit && b.laatsteActiviteit.tijdstip) || b.laatsteUpdate || '';
        return tB.localeCompare(tA);
    });

    tbody.innerHTML = gesorteerd.map(item => {
        const email = item.email || item._id || 'Onbekend';
        const naam = item.naam || email.split('@')[0].replace(/[._]/g, ' ') || 'Leerkracht';
        const school = item.school || 'Wonderwijs';
        
        const voortgangObj = item.voortgang || {};
        const completedKeys = Object.keys(voortgangObj).filter(k => voortgangObj[k] === true);
        const count = completedKeys.length;

        // Bereken percentage o.b.v. standaard Canva cursus (7 activiteiten) of totaal
        const totalEstimated = 7;
        const perc = Math.min(100, Math.round((count / totalEstimated) * 100));

        let tijdFormatted = 'Recent';
        if (item.laatsteActiviteit && item.laatsteActiviteit.tijdstip) {
            try {
                const d = new Date(item.laatsteActiviteit.tijdstip);
                tijdFormatted = d.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
            } catch(e) {}
        } else if (item.laatsteUpdate) {
            try {
                const d = new Date(item.laatsteUpdate);
                tijdFormatted = d.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
            } catch(e) {}
        }

        const actTitel = (item.laatsteActiviteit && item.laatsteActiviteit.titel)
            ? item.laatsteActiviteit.titel
            : (count > 0 ? `${count} onderdeel/onderdelen afgerond` : 'Gestart');

        let statusBadge = '';
        if (perc >= 100) {
            statusBadge = `<span style="background: rgba(140, 198, 63, 0.18); color: #3f6212; border: 1px solid rgba(140, 198, 63, 0.35); font-size: 11.5px; font-weight: 700; padding: 4px 10px; border-radius: 9999px;">🏆 Gecertificeerd</span>`;
        } else if (count > 0) {
            statusBadge = `<span style="background: rgba(56, 189, 248, 0.15); color: #0284c7; border: 1px solid rgba(56, 189, 248, 0.3); font-size: 11.5px; font-weight: 700; padding: 4px 10px; border-radius: 9999px;">⏳ Actief bezig (${perc}%)</span>`;
        } else {
            statusBadge = `<span style="background: #f1f5f9; color: #64748b; border: 1px solid #e2e8f0; font-size: 11.5px; font-weight: 600; padding: 4px 10px; border-radius: 9999px;">Gestart</span>`;
        }

        return `
            <tr>
                <td>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div style="width: 34px; height: 34px; border-radius: 50%; background: #e0f2fe; color: #0284c7; font-weight: 800; display: flex; align-items: center; justify-content: center; font-size: 13px;">
                            ${escapeHtml(naam.charAt(0).toUpperCase())}
                        </div>
                        <div>
                            <div style="font-weight: 700; color: #0f172a; font-size: 13.5px;">${escapeHtml(naam)}</div>
                            <div style="font-size: 11.5px; color: #64748b;">🏫 ${escapeHtml(school)}</div>
                        </div>
                    </div>
                </td>
                <td>
                    <span style="font-size: 12.5px; color: #475569; font-family: monospace;">✉️ ${escapeHtml(email)}</span>
                </td>
                <td>
                    <span style="font-size: 12.5px; color: #64748b;">🕒 ${escapeHtml(tijdFormatted)}</span>
                </td>
                <td>
                    <span style="font-size: 12.5px; color: #0f172a; font-weight: 600;">${escapeHtml(actTitel)}</span>
                </td>
                <td>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <div style="flex: 1; min-width: 70px; max-width: 110px; height: 8px; background: #e2e8f0; border-radius: 9999px; overflow: hidden;">
                            <div style="width: ${perc}%; height: 100%; background: #8CC63F; border-radius: 9999px; transition: width 0.3s;"></div>
                        </div>
                        <span style="font-size: 12px; font-weight: 700; color: #334155;">${count} les(sen)</span>
                    </div>
                </td>
                <td style="text-align: right;">
                    ${statusBadge}
                </td>
            </tr>
        `;
    }).join('');
};

window.openLesAfgerondModal = function() {
    const modal = document.getElementById('lesAfgerondModal');
    if (modal) modal.style.display = 'flex';
};

window.sluitLesAfgerondModal = function(event) {
    if (event && event.target && !event.target.classList.contains('celebration-modal-overlay')) return;
    const modal = document.getElementById('lesAfgerondModal');
    if (modal) modal.style.display = 'none';
};

window.beginVolgendeLes = function() {
    const modal = document.getElementById('lesAfgerondModal');
    if (modal) modal.style.display = 'none';
    window.playerNavigeer(1);
};

window.terugNaarCursus = function() {
    const modal = document.getElementById('lesAfgerondModal');
    if (modal) modal.style.display = 'none';
    window.sluitActivityPlayer();
};

window.playerNavigeer = function(delta) {
    if (!window._activePlayerInfo || !window._huidigeCursus) return;
    const cursus = window._huidigeCursus;
    
    const allActivities = [];
    if (cursus.lessen && Array.isArray(cursus.lessen)) {
        cursus.lessen.forEach(l => {
            if (l.activiteiten && Array.isArray(l.activiteiten)) {
                l.activiteiten.forEach(a => {
                    allActivities.push({ lesId: l.id, actId: a.id });
                });
            }
        });
    }

    const currentIdx = allActivities.findIndex(x => x.actId === window._activePlayerInfo.actId);
    if (currentIdx === -1) return;

    const nextIdx = currentIdx + delta;
    if (nextIdx >= 0 && nextIdx < allActivities.length) {
        const nextItem = allActivities[nextIdx];
        window.openCanvaActivity(cursus.id, nextItem.lesId, nextItem.actId);
    } else {
        window.sluitActivityPlayer();
    }
};

window.openCertificaatModal = function(cursusId) {
    const cursus = (elearningCursussen || []).find(c => c.id == cursusId);
    if (!cursus) return;

    // Controleer streng of alle lessen/onderdelen daadwerkelijk zijn afgerond
    const lessen = Array.isArray(cursus.lessen) ? cursus.lessen : [];
    const allActIds = [];
    lessen.forEach(l => (l.activiteiten || []).forEach(a => { if (a && a.id) allActIds.push(a.id); }));
    const totalActs = allActIds.length;
    const completedActs = allActIds.filter(id => elearningProgress && elearningProgress[id] === true).length;

    if (totalActs === 0 || completedActs < totalActs) {
        alert(`🔒 Je kunt het certificaat pas downloaden of printen nadat je alle onderdelen van deze cursus hebt afgerond (${completedActs}/${totalActs} voltooid).`);
        return;
    }

    const modal = document.getElementById('elearningCertificaatModal');
    const titelEl = document.getElementById('certificaatCursusTitel');
    const naamEl = document.getElementById('certificaatNaamLeerkracht');
    const schoolEl = document.getElementById('certificaatSchool');
    const datumEl = document.getElementById('certificaatDatum');

    const ingelogdeNaam = localStorage.getItem('ww_huidige_leerkracht') || "Leerkracht Wonderwijs";
    const ingelogdeSchool = localStorage.getItem('ww_standaard_school') || "Stichting Wonderwijs";

    if (titelEl) titelEl.innerText = cursus.certificaatTitel || cursus.titel || "Certificaat";
    if (naamEl) naamEl.innerText = ingelogdeNaam;
    if (schoolEl) schoolEl.innerText = ingelogdeSchool;
    if (datumEl) datumEl.innerText = new Date().toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });

    if (modal) modal.style.display = 'flex';
};

// ==========================================
// ADMIN LESSON BUILDER IN BEHEERDERS MODAL
// ==========================================
window.adminHuidigeLessen = [];

window.renderAdminLessonBuilder = function() {
    const container = document.getElementById('adminLessonBuilderContainer');
    if (!container) return;

    if (!window.adminHuidigeLessen || window.adminHuidigeLessen.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 24px; color: #64748b; font-size: 13px; background: #f8fafc; border: 1.5px dashed #cbd5e1; border-radius: 12px;">
                Nog geen lessen toegevoegd. Klik op <strong>'➕ Les toevoegen'</strong> om te beginnen.
            </div>
        `;
        return;
    }

    container.innerHTML = window.adminHuidigeLessen.map((les, lIdx) => {
        const actList = Array.isArray(les.activiteiten) ? les.activiteiten : [];

        const actHtml = actList.map((act, aIdx) => {
            const rawGoals = Array.isArray(act.leerdoelen) ? act.leerdoelen.join(', ') : (act.leerdoelen || '');
            const typeLabelClean = window.vertaalTypeLabel ? window.vertaalTypeLabel(act.typeLabel || act.type) : (act.typeLabel || 'Gids');

            return `
            <div class="admin-activity-item">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <strong style="font-size: 12.5px; color: #0f172a;">Onderdeel ${aIdx + 1} (${escapeHtml(typeLabelClean)})</strong>
                    <button type="button" onclick="window.adminVerwijderActiviteit(${lIdx}, ${aIdx})" style="color: #dc2626; border: none; background: transparent; cursor: pointer; font-size: 11.5px; font-weight: 700;">✕ Verwijder onderdeel</button>
                </div>
                <div style="display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 8px; margin-bottom: 8px;">
                    <input type="text" value="${escapeHtml(act.titel || '')}" placeholder="Titel van onderdeel" oninput="window.adminUpdateActiviteit(${lIdx}, ${aIdx}, 'titel', this.value)" style="padding: 7px 10px; border-radius: 6px; border: 1px solid #cbd5e1; font-size: 12px; font-weight: 700;">
                    <select onchange="window.adminUpdateActiviteit(${lIdx}, ${aIdx}, 'type', this.value)" style="padding: 7px 10px; border-radius: 6px; border: 1px solid #cbd5e1; font-size: 12px; background: white; font-weight: 600;">
                        <option value="guide" ${act.type === 'guide' ? 'selected' : ''}>Gids / Handleiding (📋)</option>
                        <option value="video" ${act.type === 'video' ? 'selected' : ''}>Video (▶)</option>
                        <option value="cheatsheet" ${act.type === 'cheatsheet' ? 'selected' : ''}>Spiekbrief (📖)</option>
                        <option value="opdracht" ${act.type === 'opdracht' ? 'selected' : ''}>Opdracht (✏️)</option>
                    </select>
                    <input type="text" value="${escapeHtml(act.duur || '4 min')}" placeholder="Duur (bijv. 4 min)" oninput="window.adminUpdateActiviteit(${lIdx}, ${aIdx}, 'duur', this.value)" style="padding: 7px 10px; border-radius: 6px; border: 1px solid #cbd5e1; font-size: 12px;">
                </div>

                <div style="margin-bottom: 8px;">
                    <input type="text" value="${escapeHtml(act.ondertitel || '')}" placeholder="Korte inleidende ondertitel van dit onderdeel..." oninput="window.adminUpdateActiviteit(${lIdx}, ${aIdx}, 'ondertitel', this.value)" style="width: 100%; box-sizing: border-box; padding: 6px 10px; border-radius: 6px; border: 1px solid #cbd5e1; font-size: 12px; margin-bottom: 6px;">
                    <input type="text" value="${escapeHtml(rawGoals)}" placeholder="Wat je leert / Leerdoelen (komma-gescheiden, bijv: Startpagina verkennen, Lessen aanpassen)" oninput="window.adminUpdateActiviteit(${lIdx}, ${aIdx}, 'leerdoelen', this.value.split(',').map(s=>s.trim()).filter(Boolean))" style="width: 100%; box-sizing: border-box; padding: 6px 10px; border-radius: 6px; border: 1px solid #cbd5e1; font-size: 12px;">
                </div>

                ${act.type === 'video' ? `
                    <div style="margin-bottom: 8px;">
                        <input type="text" value="${escapeHtml(act.videoUrl || '')}" placeholder="YouTube Video URL (bijv. https://www.youtube.com/watch?v=...)" oninput="window.adminUpdateActiviteit(${lIdx}, ${aIdx}, 'videoUrl', this.value)" style="width: 100%; box-sizing: border-box; padding: 7px 10px; border-radius: 6px; border: 1.5px solid #cbd5e1; font-size: 12px;">
                    </div>
                ` : ''}

                <!-- VISUELE TAAKBALK (GEEN COMPUTERCALLS OF TAGS NODIG!) -->
                <div style="margin-top: 10px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                        <span style="font-size: 11.5px; font-weight: 700; color: #475569;">Lesinhoud &amp; Tekst (Visuele editor):</span>
                        <button type="button" id="btnToggleCode_${lIdx}_${aIdx}" onclick="window.toggleCodeView(${lIdx}, ${aIdx})" style="background: none; border: none; font-size: 11px; color: #64748b; cursor: pointer; text-decoration: underline;">&lt;/&gt; Code bekijken</button>
                    </div>

                    <div class="visual-toolbar">
                        <button type="button" class="visual-toolbar-btn btn-accent" onclick="window.adminVoegVisueleAfbeeldingToe(${lIdx}, ${aIdx})" title="Afbeelding invoegen of direct uploaden vanaf je computer">
                            <span>🖼️</span> Afbeelding toevoegen
                        </button>
                        <button type="button" class="visual-toolbar-btn" onclick="window.adminVoegVisueleKopToe(${lIdx}, ${aIdx})" title="Tussentitel / Kop toevoegen (verschijnt automatisch in 'Op deze pagina')">
                            <span>🔤</span> Tussentitel
                        </button>
                        <button type="button" class="visual-toolbar-btn" onclick="window.adminVoegVisueleTipToe(${lIdx}, ${aIdx})" title="Opvallend groen/geel Wonderwijs tip-kader">
                            <span>💡</span> Tip-kader
                        </button>
                        <button type="button" class="visual-toolbar-btn" onclick="window.execVisualCmd(${lIdx}, ${aIdx}, 'insertUnorderedList')" title="Opsomming / Puntenlijst">
                            <span>•</span> Opsomming
                        </button>
                        <button type="button" class="visual-toolbar-btn" onclick="window.execVisualCmd(${lIdx}, ${aIdx}, 'bold')" title="Vetgedrukt (B)">
                            <strong>B</strong>
                        </button>
                        <button type="button" class="visual-toolbar-btn" onclick="window.execVisualCmd(${lIdx}, ${aIdx}, 'italic')" title="Schuingedrukt (I)">
                            <em>I</em>
                        </button>
                        <button type="button" class="visual-toolbar-btn" onclick="window.adminVoegVisueleLinkToe(${lIdx}, ${aIdx})" title="Link / URL invoegen">
                            <span>🔗</span> Link
                        </button>
                    </div>

                    <!-- HET VISUELE TEKSTVELD WAARIN ALLES METEEN ZICHTBAAR IS ALS IN WORD / CANVA (AUTOMATISCH SCHOON PLUS JAKARTA SANS) -->
                    <div id="visualEditor_${lIdx}_${aIdx}" class="visual-lesson-editor" contenteditable="true" onpaste="window.handleVisualEditorPaste(event, ${lIdx}, ${aIdx})" oninput="window.syncVisualEditor(${lIdx}, ${aIdx})" onblur="window.syncVisualEditor(${lIdx}, ${aIdx})">${act.inhoudHtml || '<p>Typ hier je lesinstructie voor de leerkracht...</p>'}</div>

                    <!-- Optionele broncode textarea -->
                    <textarea id="adminActInhoud_${lIdx}_${aIdx}" rows="6" oninput="window.syncFromRawTextarea(${lIdx}, ${aIdx})" style="display: none; width: 100%; box-sizing: border-box; padding: 10px; border-radius: 0 0 8px 8px; border: 1.5px solid #cbd5e1; font-size: 12px; font-family: monospace; line-height: 1.5;">${escapeHtml(act.inhoudHtml || '')}</textarea>
                </div>
            </div>
            `;
        }).join('');

        return `
            <div class="admin-lesson-item">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <span style="font-size: 13.5px; font-weight: 800; color: #0f172a;">Les ${lIdx + 1}</span>
                    <button type="button" onclick="window.adminVerwijderLes(${lIdx})" style="color: #dc2626; border: none; background: transparent; cursor: pointer; font-size: 12px; font-weight: 700;">🗑️ Les verwijderen</button>
                </div>
                <div style="display: grid; grid-template-columns: 50px 1fr; gap: 8px; margin-bottom: 8px;">
                    <input type="text" value="${escapeHtml(les.icoon || '👋')}" placeholder="Emoji" oninput="window.adminUpdateLes(${lIdx}, 'icoon', this.value)" style="text-align: center; font-size: 18px; padding: 6px; border-radius: 6px; border: 1px solid #cbd5e1;">
                    <input type="text" value="${escapeHtml(les.titel || '')}" placeholder="Lestitel (bijv. Welkom bij de basisbenodigdheden)" oninput="window.adminUpdateLes(${lIdx}, 'titel', this.value)" style="padding: 8px 10px; border-radius: 6px; border: 1px solid #cbd5e1; font-size: 13px; font-weight: 700;">
                </div>
                <textarea rows="2" placeholder="Korte inleidende beschrijving van deze les..." oninput="window.adminUpdateLes(${lIdx}, 'beschrijving', this.value)" style="width: 100%; box-sizing: border-box; padding: 6px 10px; border-radius: 6px; border: 1px solid #cbd5e1; font-size: 12px; margin-bottom: 10px;">${escapeHtml(les.beschrijving || '')}</textarea>

                <div style="background: #f1f5f9; padding: 12px; border-radius: 10px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                        <span style="font-size: 12px; font-weight: 700; color: #334155;">Onderdelen / Activiteiten in deze les:</span>
                        <button type="button" onclick="window.adminVoegActiviteitToe(${lIdx})" style="padding: 5px 10px; font-size: 11.5px; background: #0f172a; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 700;">➕ Onderdeel toevoegen</button>
                    </div>
                    ${actHtml || '<div style="font-size: 11.5px; color: #888; text-align: center; padding: 10px; background: white; border-radius: 8px; border: 1px dashed #cbd5e1;">Nog geen onderdelen. Klik op <strong>+ Onderdeel toevoegen</strong>.</div>'}
                </div>
            </div>
        `;
    }).join('');
};

window.execVisualCmd = function(lIdx, aIdx, cmd, val = null) {
    const editor = document.getElementById(`visualEditor_${lIdx}_${aIdx}`);
    if (!editor) return;
    editor.focus();
    document.execCommand(cmd, false, val);
    window.syncVisualEditor(lIdx, aIdx);
};

window.adminVoegVisueleKopToe = function(lIdx, aIdx) {
    const editor = document.getElementById(`visualEditor_${lIdx}_${aIdx}`);
    if (!editor) return;
    editor.focus();
    const sel = window.getSelection();
    let text = sel ? sel.toString().trim() : '';
    if (!text) text = prompt("Voer de titel van de stap of het kopje in:", "Nieuwe stap") || '';
    if (!text) return;

    document.execCommand('insertHTML', false, `<h3>${escapeHtml(text)}</h3><p>Typ hier je toelichting bij deze stap...</p>`);
    window.syncVisualEditor(lIdx, aIdx);
};

window.adminVoegVisueleTipToe = function(lIdx, aIdx) {
    const editor = document.getElementById(`visualEditor_${lIdx}_${aIdx}`);
    if (!editor) return;
    editor.focus();
    const tip = prompt("Voer de tip in voor leerkrachten:", "Wonderwijs Tip: ...") || '';
    if (!tip) return;

    document.execCommand('insertHTML', false, `<div class="lesson-callout"><strong>💡 Wonderwijs Tip:</strong> ${escapeHtml(tip)}</div><p><br></p>`);
    window.syncVisualEditor(lIdx, aIdx);
};

window.adminVoegVisueleLinkToe = function(lIdx, aIdx) {
    const editor = document.getElementById(`visualEditor_${lIdx}_${aIdx}`);
    if (!editor) return;
    editor.focus();
    const url = prompt("Voer de weblink / URL in (bijv. https://www.canva.com):", "https://") || '';
    if (!url || url === "https://") return;
    const sel = window.getSelection();
    const text = (sel && sel.toString().trim()) ? sel.toString().trim() : url;
    document.execCommand('insertHTML', false, `<a href="${encodeURI(url)}" target="_blank" rel="noopener noreferrer" style="color: #7c3aed; text-decoration: underline; font-weight: 600;">${escapeHtml(text)}</a>`);
    window.syncVisualEditor(lIdx, aIdx);
};

window.adminVoegVisueleAfbeeldingToe = function(lIdx, aIdx) {
    const editor = document.getElementById(`visualEditor_${lIdx}_${aIdx}`);
    if (!editor) return;

    const keuze = confirm("🖼️ Afbeelding toevoegen aan deze les:\n\n• Klik op 'OK' om direct een afbeelding te kiezen van je computer/tablet.\n• Klik op 'Annuleren' om een internetlink of bestandspad (zoals img/canva/canva_homepage.png) in te vullen.");

    if (keuze) {
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*';
        fileInput.style.display = 'none';
        document.body.appendChild(fileInput);

        fileInput.onchange = async (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) { fileInput.remove(); return; }
            try {
                let dataUrl = await new Promise((resolve) => {
                    const r = new FileReader();
                    r.onload = ev => resolve(ev.target.result);
                    r.readAsDataURL(file);
                });
                if (typeof window.compressImage === 'function') {
                    dataUrl = await window.compressImage(dataUrl, 1440, 1080, 0.82);
                }
                const caption = prompt("Onderschrift bij deze afbeelding (optioneel):", file.name.replace(/\.[^/.]+$/, "")) || '';
                const imgHtml = `<div class="canva-guide-img-container"><img src="${dataUrl}" alt="${escapeHtml(caption)}" loading="lazy">${caption ? `<div class="canva-guide-img-caption"><span>🖼️</span> ${escapeHtml(caption)}</div>` : ''}</div><p><br></p>`;
                editor.focus();
                document.execCommand('insertHTML', false, imgHtml);
                window.syncVisualEditor(lIdx, aIdx);
            } catch(err) {
                alert("Fout bij uploaden afbeelding: " + err.message);
            } finally {
                fileInput.remove();
            }
        };
        fileInput.click();
    } else {
        const url = prompt("Voer de afbeeldingslink of het bestandspad in (bijv. img/canva/canva_homepage.png):", "img/canva/");
        if (!url || !url.trim()) return;
        const caption = prompt("Onderschrift bij deze afbeelding (optioneel):", "") || '';
        const imgHtml = `<div class="canva-guide-img-container"><img src="${url.trim()}" alt="${escapeHtml(caption)}" loading="lazy">${caption ? `<div class="canva-guide-img-caption"><span>🖼️</span> ${escapeHtml(caption)}</div>` : ''}</div><p><br></p>`;
        editor.focus();
        document.execCommand('insertHTML', false, imgHtml);
        window.syncVisualEditor(lIdx, aIdx);
    }
};

window.handleVisualEditorPaste = function(event, lIdx, aIdx) {
    event.preventDefault();
    const clipboardData = event.clipboardData || window.clipboardData;
    let pastedData = clipboardData.getData('text/html') || clipboardData.getData('text/plain') || '';
    if (pastedData) {
        pastedData = window.saniteerLesHtml(pastedData);
        document.execCommand('insertHTML', false, pastedData);
        window.syncVisualEditor(lIdx, aIdx);
    }
};

window.syncVisualEditor = function(lIdx, aIdx) {
    const editor = document.getElementById(`visualEditor_${lIdx}_${aIdx}`);
    const act = window.adminHuidigeLessen?.[lIdx]?.activiteiten?.[aIdx];
    if (editor && act) {
        const cleanHtml = window.saniteerLesHtml(editor.innerHTML);
        act.inhoudHtml = cleanHtml;
        const rawTa = document.getElementById(`adminActInhoud_${lIdx}_${aIdx}`);
        if (rawTa) rawTa.value = cleanHtml;
        window.slaConceptBackupOp();
    }
};

window.syncFromRawTextarea = function(lIdx, aIdx) {
    const rawTa = document.getElementById(`adminActInhoud_${lIdx}_${aIdx}`);
    const editor = document.getElementById(`visualEditor_${lIdx}_${aIdx}`);
    const act = window.adminHuidigeLessen?.[lIdx]?.activiteiten?.[aIdx];
    if (rawTa && act) {
        const cleanHtml = window.saniteerLesHtml(rawTa.value);
        act.inhoudHtml = cleanHtml;
        if (editor) editor.innerHTML = cleanHtml;
        window.slaConceptBackupOp();
    }
};

window.syncAllLessonsFromDOM = function() {
    if (!window.adminHuidigeLessen || !Array.isArray(window.adminHuidigeLessen)) return;
    
    const lessonItems = document.querySelectorAll('.admin-lesson-item');
    lessonItems.forEach((lItem, lIdx) => {
        if (!window.adminHuidigeLessen[lIdx]) return;
        const les = window.adminHuidigeLessen[lIdx];
        
        const icoonInput = lItem.querySelector('input[placeholder="Emoji"]');
        if (icoonInput) les.icoon = icoonInput.value;
        
        const titelInput = lItem.querySelector('input[placeholder*="Lestitel"]');
        if (titelInput) les.titel = titelInput.value;
        
        const descInput = lItem.querySelector('textarea[placeholder*="inleidende beschrijving"]');
        if (descInput) les.beschrijving = descInput.value;
        
        const actItems = lItem.querySelectorAll('.admin-activity-item');
        if (Array.isArray(les.activiteiten)) {
            actItems.forEach((aItem, aIdx) => {
                if (!les.activiteiten[aIdx]) return;
                const act = les.activiteiten[aIdx];
                
                const actTitelInput = aItem.querySelector('input[placeholder*="Titel van onderdeel"]');
                if (actTitelInput) act.titel = actTitelInput.value;
                
                const actSelect = aItem.querySelector('select');
                if (actSelect) {
                    act.type = actSelect.value;
                    const labels = { video: 'Video', guide: 'Gids', cheatsheet: 'Spiekbrief', opdracht: 'Opdracht' };
                    act.typeLabel = labels[act.type] || act.type;
                }
                
                const actDuurInput = aItem.querySelector('input[placeholder*="Duur"]');
                if (actDuurInput) act.duur = actDuurInput.value;
                
                const actOndertitelInput = aItem.querySelector('input[placeholder*="ondertitel"]');
                if (actOndertitelInput) act.ondertitel = actOndertitelInput.value;
                
                const actGoalsInput = aItem.querySelector('input[placeholder*="Leerdoelen"]');
                if (actGoalsInput) {
                    act.leerdoelen = actGoalsInput.value.split(',').map(s => s.trim()).filter(Boolean);
                }
                
                const actVideoInput = aItem.querySelector('input[placeholder*="YouTube Video URL"]');
                if (actVideoInput) act.videoUrl = actVideoInput.value;
                
                const editor = document.getElementById(`visualEditor_${lIdx}_${aIdx}`);
                const rawTa = document.getElementById(`adminActInhoud_${lIdx}_${aIdx}`);
                if (editor && editor.style.display !== 'none') {
                    act.inhoudHtml = window.saniteerLesHtml(editor.innerHTML);
                    if (rawTa) rawTa.value = act.inhoudHtml;
                } else if (rawTa) {
                    act.inhoudHtml = window.saniteerLesHtml(rawTa.value);
                    if (editor) editor.innerHTML = act.inhoudHtml;
                }
            });
        }
    });

    window.slaConceptBackupOp();
};

window.slaConceptBackupOp = function() {
    try {
        const cId = getVal('editElearningId', 'concept');
        if (window.adminHuidigeLessen && window.adminHuidigeLessen.length > 0) {
            localStorage.setItem('ww_elearning_draft_backup', JSON.stringify({
                courseId: cId,
                titel: getVal('editElearningTitel', ''),
                lessen: window.adminHuidigeLessen,
                timestamp: Date.now()
            }));
        }
    } catch(e) {}
};

window.toggleCodeView = function(lIdx, aIdx) {
    const editor = document.getElementById(`visualEditor_${lIdx}_${aIdx}`);
    const rawTa = document.getElementById(`adminActInhoud_${lIdx}_${aIdx}`);
    const btn = document.getElementById(`btnToggleCode_${lIdx}_${aIdx}`);
    if (!editor || !rawTa) return;

    if (rawTa.style.display === 'none') {
        rawTa.value = editor.innerHTML;
        rawTa.style.display = 'block';
        editor.style.display = 'none';
        if (btn) btn.innerHTML = '👁️ Visuele opmaak';
    } else {
        editor.innerHTML = rawTa.value;
        editor.style.display = 'block';
        rawTa.style.display = 'none';
        if (btn) btn.innerHTML = '&lt;/&gt; Code bekijken';
    }
    window.syncVisualEditor(lIdx, aIdx);
};

window.adminVoegLesToe = function() {
    window.syncAllLessonsFromDOM();
    const num = (window.adminHuidigeLessen ? window.adminHuidigeLessen.length : 0) + 1;
    const icons = ['👋', '🪐', '🧩', '💡', '👾', '😊', '🎉', '🤖', '🚀', '🎨', '💻'];
    const chosenIcon = icons[(num - 1) % icons.length];
    
    if (!window.adminHuidigeLessen) window.adminHuidigeLessen = [];
    window.adminHuidigeLessen.push({
        id: `les_${Date.now()}`,
        nummer: num,
        icoon: chosenIcon,
        titel: `Nieuwe Les ${num}`,
        beschrijving: 'Korte beschrijving van de inhoud van deze les.',
        activiteiten: [
            {
                id: `act_${Date.now()}_1`,
                titel: 'Introductie en Uitleg',
                type: 'guide',
                typeLabel: 'Gids',
                duur: '5 min',
                inhoudHtml: '<h3>Stappenplan</h3><p>Schrijf hier je eigen lesinstructie voor de leerkrachten.</p>'
            }
        ]
    });
    window.renderAdminLessonBuilder();
};

window.adminVerwijderLes = function(lIdx) {
    window.syncAllLessonsFromDOM();
    if (confirm("Weet je zeker dat je deze les wilt verwijderen?")) {
        window.adminHuidigeLessen.splice(lIdx, 1);
        window.renderAdminLessonBuilder();
    }
};

window.adminUpdateLes = function(lIdx, field, val) {
    if (window.adminHuidigeLessen && window.adminHuidigeLessen[lIdx]) {
        window.adminHuidigeLessen[lIdx][field] = val;
        window.slaConceptBackupOp();
    }
};

window.adminVoegActiviteitToe = function(lIdx) {
    window.syncAllLessonsFromDOM();
    if (!window.adminHuidigeLessen || !window.adminHuidigeLessen[lIdx]) return;
    if (!window.adminHuidigeLessen[lIdx].activiteiten) window.adminHuidigeLessen[lIdx].activiteiten = [];
    
    window.adminHuidigeLessen[lIdx].activiteiten.push({
        id: `act_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        titel: 'Nieuw Lesonderdeel',
        type: 'guide',
        typeLabel: 'Gids',
        duur: '5 min',
        inhoudHtml: '<p>Schrijf hier de inhoud van dit onderdeel.</p>'
    });
    window.renderAdminLessonBuilder();
};

window.adminVerwijderActiviteit = function(lIdx, aIdx) {
    window.syncAllLessonsFromDOM();
    if (window.adminHuidigeLessen && window.adminHuidigeLessen[lIdx] && window.adminHuidigeLessen[lIdx].activiteiten) {
        window.adminHuidigeLessen[lIdx].activiteiten.splice(aIdx, 1);
        window.renderAdminLessonBuilder();
    }
};

window.adminUpdateActiviteit = function(lIdx, aIdx, field, val) {
    if (window.adminHuidigeLessen && window.adminHuidigeLessen[lIdx] && window.adminHuidigeLessen[lIdx].activiteiten && window.adminHuidigeLessen[lIdx].activiteiten[aIdx]) {
        window.adminHuidigeLessen[lIdx].activiteiten[aIdx][field] = val;
        if (field === 'type') {
            const labels = { video: 'Video', guide: 'Gids', cheatsheet: 'Spiekbrief', opdracht: 'Opdracht' };
            window.adminHuidigeLessen[lIdx].activiteiten[aIdx].typeLabel = labels[val] || val;
            window.renderAdminLessonBuilder();
        } else {
            window.slaConceptBackupOp();
        }
    }
};

window.openElearningModal = function(id = null) {
    const form = document.getElementById('editElearningForm');
    if (form) form.reset();
    const prev = document.getElementById('elearningImagePreview');
    if (prev) prev.innerHTML = '';
    
    if (id) {
        document.getElementById('modalElearningTitle').innerText = "Cursus Bewerken";
        const c = (elearningCursussen || []).find(item => item.id == id);
        if (c) {
            if (document.getElementById('editElearningId')) document.getElementById('editElearningId').value = c.id;
            if (document.getElementById('editElearningTitel')) document.getElementById('editElearningTitel').value = c.titel || '';
            if (document.getElementById('editElearningCategorie')) document.getElementById('editElearningCategorie').value = c.categorie || 'Creatieve Tools';
            if (document.getElementById('editElearningNiveau')) document.getElementById('editElearningNiveau').value = c.niveau || '';
            if (document.getElementById('editElearningDuur')) document.getElementById('editElearningDuur').value = c.duur || '';
            if (document.getElementById('editElearningAuteur')) document.getElementById('editElearningAuteur').value = c.auteur || '';
            if (document.getElementById('editElearningThumbnail')) document.getElementById('editElearningThumbnail').value = c.thumbnail || '';
            if (c.thumbnail && prev) {
                prev.innerHTML = `<img src="${c.thumbnail}" style="max-height: 80px; border-radius: 8px; border: 1.5px solid #cbd5e1; box-shadow: 0 2px 6px rgba(0,0,0,0.06);">`;
            }
            if (document.getElementById('editElearningVideo')) document.getElementById('editElearningVideo').value = c.videoUrl || '';
            if (document.getElementById('editElearningOmschrijving')) document.getElementById('editElearningOmschrijving').value = c.omschrijving || '';
            if (document.getElementById('editElearningSkills')) {
                document.getElementById('editElearningSkills').value = Array.isArray(c.keySkills) ? c.keySkills.join(', ') : '';
            }
            if (document.getElementById('editElearningCertificaatTitel')) {
                document.getElementById('editElearningCertificaatTitel').value = c.certificaatTitel || '';
            }
            window.adminHuidigeLessen = Array.isArray(c.lessen) ? JSON.parse(JSON.stringify(c.lessen)) : [];

            // Controleer of er een recenter bewerkt concept / backup in localStorage staat
            try {
                const draftRaw = localStorage.getItem('ww_elearning_draft_backup');
                if (draftRaw) {
                    const draft = JSON.parse(draftRaw);
                    if (draft && String(draft.courseId) === String(c.id) && Array.isArray(draft.lessen) && draft.lessen.length > 0) {
                        const herstel = confirm("💡 Er is een recent bewerkt concept / backup van deze cursus gevonden!\n\nWil je dit bewerkte concept van je lessen herstellen?");
                        if (herstel) {
                            window.adminHuidigeLessen = JSON.parse(JSON.stringify(draft.lessen));
                            if (draft.titel && document.getElementById('editElearningTitel')) {
                                document.getElementById('editElearningTitel').value = draft.titel;
                            }
                        }
                    }
                }
            } catch(e) {}
        }
        const delBtn = document.getElementById('btnDeleteElearningFromModal');
        if (delBtn) delBtn.style.display = 'flex';
    } else {
        document.getElementById('modalElearningTitle').innerText = "Nieuwe Cursus Toevoegen";
        if (document.getElementById('editElearningId')) document.getElementById('editElearningId').value = '';
        window.adminHuidigeLessen = [];
        try {
            const draftRaw = localStorage.getItem('ww_elearning_draft_backup');
            if (draftRaw) {
                const draft = JSON.parse(draftRaw);
                if (draft && (draft.courseId === 'nieuw' || draft.courseId === 'concept' || !draft.courseId) && Array.isArray(draft.lessen) && draft.lessen.length > 0) {
                    const herstel = confirm("💡 Er is een onopgeslagen concept van een nieuwe lesreeks gevonden!\n\nWil je dit concept herstellen?");
                    if (herstel) {
                        window.adminHuidigeLessen = JSON.parse(JSON.stringify(draft.lessen));
                        if (draft.titel && document.getElementById('editElearningTitel')) {
                            document.getElementById('editElearningTitel').value = draft.titel;
                        }
                    }
                }
            }
        } catch(e) {}
        const delBtn = document.getElementById('btnDeleteElearningFromModal');
        if (delBtn) delBtn.style.display = 'none';
    }

    window.renderAdminLessonBuilder();
    const m = document.getElementById('editElearningModal');
    if (m) m.style.display = 'flex';
};

window.deleteElearning = async function(id, evt) {
    if (evt) evt.stopPropagation();
    if (!confirm("Weet je zeker dat je deze cursus wilt verwijderen?")) return;
    const idStr = String(id);
    verwijderdeElearning.push(idStr);
    localStorage.setItem('ww_verwijderde_elearning_v1', JSON.stringify(verwijderdeElearning));
    elearningCursussen = (elearningCursussen || []).filter(c => String(c.id) !== idStr);
    slaDataOp();
    if (window.renderBeheerdersTabellen) window.renderBeheerdersTabellen();
    if (window.renderElearningGrid) window.renderElearningGrid();
    window.sluitAlleModals();
    if (window.deleteElearningFromCloud) {
        await window.deleteElearningFromCloud(idStr).catch(console.warn);
    }
};

window.handleElearningImageUpload = async function(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const preview = document.getElementById('elearningImagePreview');
    const input = document.getElementById('editElearningThumbnail');
    if (preview) preview.innerHTML = '<span style="font-size:12px; color:#64748b;">Foto verwerken... ⏳</span>';
    try {
        let dataUrl = await new Promise((resolve) => {
            const r = new FileReader();
            r.onload = e => resolve(e.target.result);
            r.readAsDataURL(file);
        });
        if (typeof window.compressImage === 'function') {
            dataUrl = await window.compressImage(dataUrl, 500, 375, 0.65);
        }
        if (input) input.value = dataUrl;
        if (preview) {
            preview.innerHTML = `<img src="${dataUrl}" style="max-height: 80px; border-radius: 8px; border: 1.5px solid #cbd5e1; box-shadow: 0 2px 6px rgba(0,0,0,0.06);">`;
        }
    } catch(err) {
        console.error("Fout bij upload cursus afbeelding:", err);
    }
};

window.ensureDashboardLoaded = async function() {
    const mount = document.getElementById('appMount');
    if (!mount || document.getElementById('mainApp')) return true;
    if (window._loadingDashboardPromise) return window._loadingDashboardPromise;
    window._loadingDashboardPromise = (async () => {
        try {
            const resp = await fetch('dashboard-content.html?v=20261118H');
            if (!resp.ok) throw new Error('Kan dashboard-content niet laden.');
            mount.innerHTML = await resp.text();
            if (typeof window.initPortaalNaLogin === 'function') window.initPortaalNaLogin();
            if (typeof window.updateSidebarUserProfile === 'function') window.updateSidebarUserProfile();
            if (typeof window.updateAdminButtonVisibility === 'function') window.updateAdminButtonVisibility();
            if (typeof window.reproduceerVinkjes === 'function') window.reproduceerVinkjes();
            return true;
        } catch (err) {
            console.error("Fout bij laden dashboard-content:", err);
            return false;
        }
    })();
    return window._loadingDashboardPromise;
};

// Start eventuele deep link routering en e-learning weergave bij het laden
document.addEventListener('DOMContentLoaded', async () => {
    if (document.getElementById('appMount') && localStorage.getItem('ww_huidige_email')) {
        await window.ensureDashboardLoaded();
    }
    if (document.getElementById('elearningGrid') && typeof window.renderElearningGrid === 'function') {
        window.renderElearningGrid();
    }
    if (document.getElementById('adminMenuConfigGrid') && typeof window.renderMenuBeheerTab === 'function') {
        window.renderMenuBeheerTab();
    }
});
