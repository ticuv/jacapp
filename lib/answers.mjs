/* Short answers shown on /intrebari/ and appended to llms.txt at build time, so the two never differ.
   [question, answer, legal basis]. Every answer was read against the consolidated act (see `checked` in lib/seo.js).
   Questions that already have their own page are linked from `more`, not repeated here. */
export const ANSWERS = [
  {
    id: "proces-verbal", title: "Procesul-verbal de contravenție",
    more: [["/plata-amenda-15-zile/", "Plata amenzii în 15 zile"], ["/concurs-contraventii/", "Concursul de contravenții"]],
    items: [
      ["Ce lipsuri atrag nulitatea procesului-verbal?", "Lipsa numelui și prenumelui agentului constatator, a numelui, prenumelui sau CNP-ului contravenientului, a faptei săvârșite, a datei comiterii ei ori a semnăturii agentului. La persoanele juridice contează denumirea și sediul. Nulitatea se constată și din oficiu.", "OG 2/2001, art. 17"],
      ["În cât timp se prescrie aplicarea amenzii contravenționale?", "În 6 luni de la data săvârșirii faptei. La contravențiile continue, termenul curge de la încetarea faptei. Legile speciale pot prevedea alte termene.", "OG 2/2001, art. 13"],
      ["În cât timp trebuie comunicat procesul-verbal?", "În cel mult două luni de la data aplicării sancțiunii. Dacă termenul e depășit, executarea sancțiunii se prescrie.", "OG 2/2001, art. 14 și art. 26 alin. (3)"],
      ["Ce se întâmplă dacă refuz să semnez procesul-verbal?", "Refuzul nu împiedică încheierea procesului-verbal. Agentul menționează refuzul, confirmat de cel puțin un martor. Martorul nu e necesar dacă refuzul e înregistrat audio-video cu mijloacele organului din care face parte agentul.", "OG 2/2001, art. 19"],
      ["Poate fi martor un alt polițist?", "Un alt agent constatator nu poate fi martor. Dacă nu există martor, agentul scrie motivele pentru care procesul-verbal a fost încheiat așa.", "OG 2/2001, art. 19 alin. (2) și (3)"],
      ["Am dreptul să fac obiecțiuni în procesul-verbal?", "Da. Agentul e obligat să te informeze despre acest drept, iar obiecțiunile se scriu distinct, la rubrica „Alte mențiuni”, sub sancțiunea nulității.", "OG 2/2001, art. 16 alin. (7)"],
      ["Unde se depune plângerea contravențională?", "La judecătoria în raza căreia a fost săvârșită fapta sau la cea de la domiciliul ori sediul contravenientului. Termenul este de 15 zile de la înmânare sau comunicare, iar plângerea suspendă executarea.", "OG 2/2001, art. 31 și 32"],
    ],
  },
  {
    id: "rutier", title: "Circulația pe drumurile publice",
    more: [["/punct-amenda/", "Punctul-amendă și amenzile pe clase"], ["/legislatie-rutiera/", "Modulele de regim rutier din JAC"]],
    items: [
      ["La câte puncte de penalizare se suspendă permisul?", "La 15 puncte, pentru 30 de zile. Dacă aduni din nou cel puțin 15 puncte în următoarele 12 luni de la expirarea ultimei suspendări, suspendarea este de 60 de zile.", "OUG 195/2002, art. 103 alin. (1) lit. a) și b)"],
      ["Când este infracțiune alcoolul la volan?", "La o îmbibație de peste 0,80 g/l alcool pur în sânge, când conduci pe drumurile publice un vehicul pentru care legea cere permis. Pedeapsa este închisoarea de la 1 la 5 ani și interzicerea exercitării unor drepturi.", "Codul penal, art. 336 alin. (1)"],
      ["Ce risc dacă am băut, dar fapta nu e infracțiune?", "Amendă din clasa a IV-a, între 1.946,25 și 4.325 de lei, și suspendarea dreptului de a conduce pentru 90 de zile.", "OUG 195/2002, art. 102 alin. (3) lit. a)"],
      ["Cât se suspendă permisul pentru viteză?", "90 de zile la depășirea limitei cu mai mult de 50 km/h și 120 de zile la depășirea cu mai mult de 70 km/h. În ambele cazuri, amenda este din clasa a IV-a.", "OUG 195/2002, art. 102 alin. (3) lit. e) și alin. (4) lit. a)"],
      ["Câte puncte de penalizare sunt la depășirea vitezei?", "2 puncte la 10–20 km/h peste limită, 3 puncte la 21–30 km/h, 4 puncte la 31–40 km/h și 6 puncte la 41–50 km/h. Peste 50 km/h se suspendă dreptul de a conduce.", "OUG 195/2002, art. 108 și art. 102 alin. (3) și (4)"],
      ["Ce sancțiune are folosirea telefonului la volan?", "4 puncte de penalizare, pe lângă amendă. Dacă folosești telefonul și încalci în același timp o regulă de circulație a vehiculelor, amenda este din clasa a II-a și dreptul de a conduce se suspendă pentru 30 de zile. Fac excepție dispozitivele „mâini libere”.", "OUG 195/2002, art. 108 alin. (1) lit. c) pct. 6 și art. 100 alin. (3) lit. h)"],
      ["Cât se suspendă permisul pentru trecerea pe roșu?", "30 de zile, cu amendă din clasa a II-a. Dacă s-a produs un accident doar cu pagube materiale, suspendarea este de 60 de zile și amenda din clasa a III-a.", "OUG 195/2002, art. 100 alin. (3) lit. d) și art. 101 alin. (3) lit. a)"],
      ["Se poate reduce perioada de suspendare a permisului?", "Da, cu o treime, la cerere: treci testul de circulație, ai permisul de cel puțin un an înainte de faptă și ai plătit amenzile de circulație datorate. Nu se aplică, de exemplu, la alcool, la faptele cu suspendare de 120 de zile sau la al doilea cumul de 15 puncte în 12 luni.", "OUG 195/2002, art. 104"],
      ["Ce pedeapsă are conducerea fără permis?", "Închisoare de la 1 la 5 ani, dacă persoana nu are permis. Dacă permisul e suspendat, retras, anulat sau de altă categorie, pedeapsa este închisoarea de la 6 luni la 3 ani sau amenda.", "Codul penal, art. 335 alin. (1) și (2)"],
      ["Cât este amenda pentru lipsa anvelopelor de iarnă?", "Între 1.946,25 și 4.325 de lei, adică 9–20 de puncte-amendă. Se aplică atunci când drumul public e acoperit cu zăpadă, gheață sau polei, nu după o dată din calendar.", "OUG 195/2002, art. 102 alin. (1) pct. 28"],
    ],
  },
  {
    id: "ordine-publica", title: "Ordine publică și legitimare",
    more: [["/legi-speciale/", "Legile speciale din JAC"]],
    items: [
      ["Când te poate legitima poliția?", "Numai în cazurile prevăzute de lege. De exemplu, când încalci legea, când există motive verosimile că ai comis sau pregătești o faptă ilegală, când semeni cu o persoană căutată ori la controale și razii. Polițistul e obligat să îți spună verbal motivul.", "Legea 218/2002, art. 34"],
      ["Cât te poate ține poliția la sediu?", "Cel mult 8 ore de la începerea deplasării. Dacă identitatea nu a putut fi stabilită, termenul se prelungește până la cel mult 12 ore. După terminarea verificărilor, persoana trebuie lăsată să plece de îndată.", "Legea 218/2002, art. 36"],
      ["Ce drepturi ai când ești condus la sediul poliției?", "Să afli motivele și drepturile tale, să contești măsura, să fii asistat de avocat, să ceri informarea familiei sau a altei persoane și să fii consultat de un medic.", "Legea 218/2002, art. 38"],
      ["Ce amendă primești dacă refuzi să te legitimezi?", "Între 500 și 1.500 de lei, pentru refuzul de a da date pentru stabilirea identității la cererea justificată a organelor de ordine publică sau de urmărire penală.", "Legea 61/1991, art. 2 pct. 31 și art. 3 alin. (1) lit. c)"],
      ["Care sunt orele de liniște și cât este amenda?", "Între 22:00 și 8:00 și între 13:00 și 14:00. Amenda pentru tulburarea liniștii locatarilor este între 1.000 și 2.000 de lei. Zgomotul făcut fără drept în afara acestor ore poate fi și el sancționat, cu 200 până la 1.000 de lei.", "Legea 61/1991, art. 2 pct. 25 și 26, art. 3 alin. (1) lit. b) și c^1)"],
      ["Cât este amenda pentru injurii sau gesturi obscene în public?", "Între 200 și 1.000 de lei. Dacă fapta are loc într-o școală sau într-un spital, amenda este între 1.000 și 3.000 de lei.", "Legea 61/1991, art. 2 pct. 1, art. 3 alin. (1) lit. b) și alin. (2)"],
      ["Cât este amenda pentru fumat într-un spațiu public închis?", "Între 100 și 500 de lei pentru persoana care fumează. Firma care nu respectă interdicția riscă 5.000 de lei la prima abatere.", "Legea 349/2002, art. 3 și 10"],
    ],
  },
  {
    id: "penal", title: "Drept penal și procedură penală",
    more: [["/legislatie-penala/", "Codul penal și Codul de procedură penală în JAC"]],
    items: [
      ["Cât poate dura reținerea?", "Cel mult 24 de ore. Nu se include timpul strict necesar conducerii la sediul organului judiciar.", "Codul de procedură penală, art. 209 alin. (3)"],
      ["Între ce ore se poate face o percheziție domiciliară?", "Trebuie începută între orele 6:00 și 20:00. Excepție fac infracțiunea flagrantă și localurile deschise publicului la acea oră.", "Codul de procedură penală, art. 159 alin. (3)"],
      ["Cine poate prinde un infractor în flagrant?", "Orice persoană. Cel prins trebuie predat de îndată organelor de urmărire penală, împreună cu obiectele găsite.", "Codul de procedură penală, art. 310"],
      ["Cum se pedepsește ultrajul asupra unui polițist sau militar?", "Cu pedeapsa închisorii prevăzută pentru fapta comisă, de exemplu amenințare sau lovire, cu limitele majorate cu jumătate. Fapta trebuie să fie în legătură cu atribuțiile de serviciu.", "Codul penal, art. 257 alin. (4)"],
      ["Ce pedeapsă are părăsirea locului accidentului?", "Închisoare de la 2 la 7 ani, pentru conducătorul implicat într-un accident de circulație care pleacă fără încuviințarea poliției sau a procurorului. Nu e infracțiune, de exemplu, dacă s-au produs doar pagube materiale.", "Codul penal, art. 338"],
    ],
  },
  {
    id: "ture", title: "Ture, normă și planificare",
    more: [["/program-ture/", "Calculatorul de ture 2027"], ["/norma-ore-2027/", "Norma de ore pe luni, 2027"], ["/shiftr/", "Planificatorul de ture ÎnGrafic"]],
    items: [
      ["Câte ore lucrează un polițist pe săptămână?", "Programul este de 8 ore pe zi, 5 zile pe săptămână, stabilit astfel încât serviciul să aibă continuitate. Formele de organizare se stabilesc prin ordin al ministrului afacerilor interne.", "Legea 360/2002, art. 39 alin. (1) și (2)"],
      ["De câte ori se poate amâna repausul săptămânal al polițistului?", "Cel mult de două ori într-o lună, în mod excepțional, dacă interesele serviciului o cer.", "Legea 360/2002, art. 39 alin. (3)"],
      ["Poate fi chemat polițistul în afara programului?", "Da, în situații temeinic justificate, pentru îndeplinirea atribuțiilor de serviciu. Timpul lucrat se compensează, potrivit legii.", "Legea 360/2002, art. 44 alin. (2)"],
      ["Cum îmi planific turele pe tot anul?", "În JAC, la ÎnGrafic, alegi tiparul, de exemplu 12/24 cu 12/48 sau 24/72, iar aplicația pune turele până la sfârșitul anului. Calculează norma, orele peste normă și soldul și te anunță înainte de fiecare tură.", null],
    ],
  },
  {
    id: "mutari", title: "Mutări în MAI",
    more: [["/mutari-mai/", "Cum te muți în MAI, pas cu pas"], ["/chat/", "Chatul cu colegii"]],
    items: [
      ["Unde găsesc anunțuri de mutare pentru polițiști, jandarmi și pompieri?", "În aplicația JAC, la Chat, secțiunea Mutări. Cauți după județ sau armă, iar anunțurile care se potrivesc cu al tău apar primele.", null],
      ["Sunt anonime anunțurile de mutare din JAC?", "Da. În anunț apare „Coleg din Cluj”, nu numele tău. Vă vedeți numele abia după ce unul dintre voi acceptă cererea celuilalt.", null],
      ["Din ce dată se fac mutările în altă unitate MAI?", "De regulă trimestrial: 1 ianuarie, 1 aprilie, 1 iulie și 1 octombrie. Ordinele prevăd și excepții.", "OMAI 140/2016, Anexa nr. 7, art. 18^2; OMAI 177/2016, Anexa, art. 43^1"],
      ["Ce act reglementează mutarea polițiștilor și a militarilor?", "Pentru polițiști, Legea 360/2002 și Anexa nr. 7 la OMAI 140/2016. Pentru cadrele militare din Jandarmerie și ISU, Anexa la OMAI 177/2016.", "Legea 360/2002, art. 27^1; OMAI 140/2016; OMAI 177/2016"],
    ],
  },
  {
    id: "aplicatia", title: "Aplicația JAC",
    more: [["/jandarmerie/", "JAC pentru Jandarmerie"], ["/politie/", "JAC pentru Poliție"], ["/politia-de-frontiera/", "JAC pentru Poliția de Frontieră"], ["/isu/", "JAC pentru ISU"], ["/penitenciare/", "JAC pentru penitenciare (ANP)"], ["/mapn/", "JAC pentru militari (MApN)"]],
    items: [
      ["JAC se plătește?", "Se descarcă gratuit și nu are reclame. Dacă intri cu Google până pe 15 ianuarie 2027, ai toate funcțiile PRO gratuit până la lansarea comercială. După aceea, varianta Basic rămâne gratuită, cu 8 legi speciale și un număr limitat de accesări pe lună la ele, iar PRO costă de la 3,33 lei pe lună, în echipaj. Plătești doar dacă alegi tu un abonament.", null],
      ["Este JAC o aplicație de încredere?", "Da. Aplicația e făcută de un coleg, se descarcă din Google Play și App Store și are peste 190 de evaluări de 5 stele. Nu îți cere date de card. Textele legilor vin de pe Portalul Legislativ, iar lângă fiecare faptă vezi articolul, ca să îl poți verifica.", null],
      ["Pentru cine este JAC?", "Pentru Poliție, Poliția Rutieră, Poliția de Frontieră, Jandarmerie, ISU, penitenciare (ANP) și armată (MApN). La prima pornire îți alegi structura și vezi legile care te privesc. Poți alege mai multe.", null],
      ["Merge JAC fără internet?", "Da. Fișele, amenzile, textele legilor și turele sunt pe telefon. Îți trebuie internet pentru chat, pentru mutări și pentru actualizări.", null],
    ],
  },
];
