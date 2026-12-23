/* Store ratings and reviews shown on the home page. Update by hand from the two store pages, then change `checked`.
   five / total = 5-star ratings / all ratings. Review texts are quoted exactly; full names are cut to first name + initial.
   These stay out of the structured data on purpose: Google does not accept ratings collected from other sites. */
export const RATINGS = {
  checked: "23 decembrie 2026",
  play: { five: 78, total: 79, avg: "5,0" },
  ios: { five: 176, total: 176, avg: "5,0" },
};
/* „Peste N”: all ratings, rounded down to tens and strictly under the real total. */
export const OVER = Math.floor((RATINGS.play.total + RATINGS.ios.total - 1) / 10) * 10;

export const REVIEWS = [
  ["ios", "EngNim", "Acest om merita o medalie. Aplicatia este cea mai buna, intuitiva, bine gandita dintre toate. Ture/acte normative, totul la un loc. Ajuta foarte mult. Multumim, si felicitari pentru aceasta realizare!"],
  ["ios", "VeNoM_xo", "Asta înseamnă dedicare și cooperare cu cei cărora le este destinată aplicatia. Bravo vouă! Exact ce ne trebuia!"],
  ["ios", "Patira2003", "Felicitări pentru implicare , aplicația este extraordinară, exact ce avem nevoie pentru a ne organiza sarcinile de serviciu ."],
  ["ios", "Dar.1344", "Nu există aplicație mai bună și folositoare ca aceasta. Felicitări !!"],
  ["play", "Mario G.", "Cea mai bună pe parte de legislație, foarte interactivă și de ajutor."],
  ["play", "David S.", "cea mai bună și completă aplicație !!!"],
  ["play", "Adrian B.", "Superba și foarte bine organizata."],
  ["ios", "Kenton1337", "O aplicatie foarte utila si bine gandita, interfata foarte frumoasa, per total nota 10++"],
  ["play", "Andrei R.", "Super aplicatie!"],
  ["play", "Mișu", "O aplicație foarte bună. Ajută extraordinar de mult."],
  ["ios", "elena6818", "E un life saver, îți ușurează atât de mult munca. Mă bucur că mai sunt oameni care nu doar că au idei bune, dar le și pun în practică"],
  ["play", "Tanaka Senshin", "Felicitări pentru aplicație! Ultimele update -uri au adus un plus de funcționalitate. Genială ideea cu selectia după competențe a actelor normative. Bravo! 10*"],
  ["ios", "Iulian2221", "O aplicație foarte intuitivă și utilă. Ma ajuta foarte mult în teren."],
  ["play", "Ionuț-Cristian", "Este ușor de utilizat și îmi place designul"],
  ["play", "Dumitru R.", "Felicitari pentru aplicatie si multumim!"],
  ["ios", "Adrian T.", "O aplicație extrem de utilă și bine organizată! Oferă acces rapid la legislație și include un planificator foarte practic pentru turele de serviciu."],
  ["play", "George R.", "Foarte intuitivă și utilă, mulțumesc frumos!🫡"],
  ["play", "Dragos R.", "Extraordinară"],
  ["ios", "sebikol", "O aplicatie corecta, utila si foarte importanta in activitatea zilnica!"],
  ["play", "Dark Kinght 2234", "Foarte bună aplicația și usor de folosit"],
  ["ios", "Andreeeis", "Foarte bună aplicația! Este cu mult peste celelalte aplicații similare"],
  ["play", "Dragos C.", "o aplicație utilă . felicitari"],
  ["ios", "Jordas02", "O aplicatie foarte utila pentru armele din M.A.I. Este net superioara altor aplicatii."],
  ["ios", "Cosmx2", "Foarte utilă aplicația"],
  ["play", "Marian S.", "Foarte benefică!"],
  ["play", "Daniel P.", "Felicitări pentru aplicație!"],
  ["ios", "denisdenyn", "Cea mai bună aplicație! O recomand tuturor"],
  ["play", "Cosmin A.", "exceptional"],
  ["ios", "AlinCruZ", "Aplicație foarte utilă, intuitivă și bine gândită! Un ajutor real în activitatea de zi cu zi. Recomand!"],
  ["ios", "CValentinn", "Aplicația ideală !"],
  ["play", "Ovidiu D.", "Foarte utila"],
  ["play", "Nicolae A.", "super aplicatia"],
  ["play", "Călin G.", "Recomand"],
];
