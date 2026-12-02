(function () {
  var trip = window.TRIP || {};

  function roman(n) {
    var map = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
      [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    var out = "";
    map.forEach(function (pair) {
      while (n >= pair[0]) { out += pair[1]; n -= pair[0]; }
    });
    return out;
  }

  function parseDate(s) {
    if (!s) return null;
    var p = s.split("-");
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  function formatDate(d) {
    return d.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // Name
  document.querySelectorAll("[data-naam]").forEach(function (n) {
    if (trip.naam) n.textContent = trip.naam;
  });
  if (trip.naam) document.title = trip.naam + " " + (trip.leeftijd || 65) + " in Rome";

  // Dates and countdown
  var vertrek = parseDate(trip.vertrek);
  var terug = parseDate(trip.terug);
  var when = document.getElementById("when");
  if (vertrek) {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var days = Math.round((vertrek - today) / 86400000);
    var range = formatDate(vertrek) + (terug ? " tot " + formatDate(terug) : "");
    var status;
    if (days > 1) status = "Nog " + days + " nachtjes slapen";
    else if (days === 1) status = "Morgen gaan we";
    else if (days === 0) status = "Vandaag vertrekken we";
    else if (terug && today <= terug) status = "We zijn in Rome";
    else status = "Wat een reis was het";
    when.textContent = "";
    when.appendChild(el("span", "hero__range", range));
    when.appendChild(el("strong", "hero__count", status));
  }

  // Intro
  document.getElementById("intro").textContent = trip.intro || "";

  // Program
  var list = document.getElementById("days");
  (trip.programma || []).forEach(function (day, i) {
    var li = el("li", "day");
    var num = el("span", "day__num", roman(i + 1));
    num.setAttribute("aria-hidden", "true");
    var body = el("div", "day__body");
    var label = "Dag " + (i + 1);
    if (vertrek) {
      var d = new Date(vertrek);
      d.setDate(d.getDate() + i);
      label += ", " + d.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" });
    }
    body.appendChild(el("p", "day__label", label));
    body.appendChild(el("h3", "day__title", day.titel));
    if (day.tekst) body.appendChild(el("p", "day__text", day.tekst));
    li.appendChild(num);
    li.appendChild(body);
    list.appendChild(li);
  });

  // Practical
  var facts = document.getElementById("facts");
  (trip.praktisch || []).forEach(function (f) {
    var row = el("div", "fact");
    row.appendChild(el("dt", null, f.label));
    var dd = el("dd", f.waarde ? null : "is-pending", f.waarde || "Volgt nog");
    row.appendChild(dd);
    facts.appendChild(row);
  });

  // Packing list, remembered per device
  var KEY = "mamsie65-paklijst";
  var checked = {};
  try { checked = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { checked = {}; }

  var packing = document.getElementById("packing");
  (trip.paklijst || []).forEach(function (item, i) {
    var li = el("li", "pack");
    var id = "pack-" + i;
    var box = document.createElement("input");
    box.type = "checkbox";
    box.id = id;
    box.checked = !!checked[item];
    box.addEventListener("change", function () {
      checked[item] = box.checked;
      try { localStorage.setItem(KEY, JSON.stringify(checked)); } catch (e) { /* storage unavailable */ }
    });
    var label = el("label", null, item);
    label.htmlFor = id;
    li.appendChild(box);
    li.appendChild(label);
    packing.appendChild(li);
  });
})();
