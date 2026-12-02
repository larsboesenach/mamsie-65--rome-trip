// All site content lives here. Edit this file to fill in the trip.
// Leave a value as null to show "volgt nog" on the site.
// Note: this repo is public. Do not put addresses, phone numbers or booking codes here.

window.TRIP = {
  naam: "Mamsie",
  leeftijd: 65,

  // Format: "2027-04-12". null = date not known yet.
  vertrek: null,
  terug: null,

  intro:
    "Vijfenzestig jaar, en dat vieren we in de eeuwige stad. Hier staat alles voor de reis: het programma, waar we slapen en wat er mee moet.",

  // One entry per day, in order. Each day is a short title and a few lines.
  programma: [
    {
      titel: "Aankomst en Trastevere",
      tekst: "Inchecken, koffers neer en 's avonds eten in Trastevere, aan de overkant van de Tiber.",
    },
    {
      titel: "Colosseum en Forum Romanum",
      tekst: "Rustig beginnen, tickets op tijd. Daarna lunch en een middagslaapje verdiend.",
    },
    {
      titel: "Vaticaan en Sint-Pieter",
      tekst: "De Vaticaanse Musea in de ochtend, de koepel van de Sint-Pieter voor wie durft.",
    },
    {
      titel: "Verjaardag",
      tekst: "Ontbijt op bed, de Trevifontein voor een muntje, en een lang diner om het te vieren.",
    },
    {
      titel: "Villa Borghese en terug",
      tekst: "Een laatste wandeling door het park, een ijsje, en dan naar het vliegveld.",
    },
  ],

  // Practical info. null = "volgt nog".
  praktisch: [
    { label: "Heenvlucht", waarde: null },
    { label: "Terugvlucht", waarde: null },
    { label: "Hotel", waarde: null },
    { label: "Wie gaan er mee", waarde: null },
  ],

  paklijst: [
    "Paspoort of ID-kaart",
    "Goede wandelschoenen",
    "Iets om schouders en knieën te bedekken (voor de kerken)",
    "Zonnebril en zonnebrand",
    "Oplader en stekkeradapter",
    "Medicijnen",
    "Een mooie outfit voor het verjaardagsdiner",
  ],
};
