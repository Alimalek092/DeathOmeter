(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var app = $("app");
  if (window.lucide) {
    try { lucide.createIcons(); } catch (e) {}
  }

  /* 360x180 1-bit land mask (Natural Earth) */
  var MASK_B64 = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/v8/AOD//z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+///D/////5//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAH/j/+//////8PAAAAgB0AAHgAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAOD//wP8//////8BAACAfx4AAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAA4+I73//n///////8AAAAAfwAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAOAQACDwP4D///////8BAAAAPAQAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAADzAgPP5H8D//////38AAAAAAAAAAAAA4AEAAAD+DwAAAAAAAAAAAAAAAAAAAIC/g7PfBwAA/v////8AAAAAAAAAAADgBwAAwP//PwAA4B8AAAAAAAAAAAAAAAAMAAB8AgAA+P////8AAAAAAAAAAABwAAAA/P//AwAAAAAAAAAAAAAAAAAAAP8Ahvc5OwAA8P///38AAAAAAAAAAAAcAADg////34cHAAcAAAAAAAAAAAAAgN9/xzf8RwAA4P///z8AAAAAAAAAAAAPAB7g//////8fgD8AAAAAAQAAAAAAAO//B3f8/wsA4P///z8AAAAAAAAAAAAPAG////////8f2f8HAAAAAAD4HwAAAAD4H/D4/38A4P///xMAAAAAAPAHAAAAgN//////////////DwAAAAD+///h/4//H+/Bg/8BwP7//w8AAAAAwP8fAAAAj9///////////////88/A+D///////8DB8TPB/4AAP///wAAAAAA8P//AwDjf77/////////////////DwD////////////vh/kPwP//BwAAAAAA/P//H/P//5//////////////////34H8////////////Afw/gP//AQAQAAAA/v8fH////+///////////////////vD///////////9fAPwYgP8PAOA/AAAA/+N/8P//////////////////////QID4///////////Pw/0DAP8HAMAfAACA//F//v////////////////////8/AAP4///////////BBPAHAP4HAAAAAADg//z///////////////////////9/AID///////////8AQ4ABAPwBAAAAAAD8P/7///////////////////////9fAMD//////////z8AwA8AAPgBAAAAAAD+H/7/////////////////////Of8BAID///z//////z8AwD8AAMABAAAAAAD+P/z///////////////////9/wH8AAAD8MwD//////x8AwH8MAAAAAAAAAAD+P2D///////////////////95cAAAAACAAwD8/////38AwP8eAAAAAAAAgAGcH/D//////////////////wEAOAAAAADADgDA/////38AgP8/AAAAAAAAwANAH/T//////////////////wAAfgAAAAAwAAAA//////8PgP8/AAAAAAAAwAFwD/7/////////////////PwAAfwAAAAAGAAAA//////8/wP//AAAAAAAAwAOwA/7/////////////////DwCAPwAAAIAAAAAA/v//////8///BwAAAAAAOAcgcP//////////////////HwAAHwAAAAAAAACA+P//////4///DwAAAAAAOA74/////////////////////wUADwAAAAAAAAAA8P//////4///DwAAAAAAGD///////////////////////wUAAwAAAAAAAAAA8P//////7///FwAAAAAAAB///////////////////////wUAAgAAAAAAAAAA0P//////////DAAAAAAAgOH//////////////////////w0AAAAAAAAAAAAAYP////////8xLAAAAAAAAPz//////////////////////wwAAAAAAAAAAAAAAP7//////38HfgAAAAAAgP///////////////////////wQAAAAAAAAAAAAAAP3///////8HUAAAAAAAAP7/////////////////////fwQAAAAAAAAAAAAAAP////////+XAAAAAAAAAPz///93/D/+////////////PwwAAAAAAAAAAAAAAP////////9/AAAAAAAAAPj//f9j/g/+////////////HwAAAAAAAAAAAAAAAP////////8MAAAAAAAAAPj/+P8B/Mf/////////////DwQAAAAAAAAAAAAAAP///////z8AAAAAAAAAcPzH8/8A8I//////////////Bx4AAAAAAAAAAAAAAP///////x8AAAAAAAAA+H+Aw/8AwA/+//////////9/AA8AAAAAAAAAAAAAAP///////x8AAAAAAAAA+D8Aj//w4R/8//////////8/AAAAAAAAAAAAAAAAAP///////wMAAAAAAAAA+B8wuE/+/z/+/////////98fAAMAAAAAAAAAAAAAAP///////wMAAAAAAAAA+A8wEMf//x/+/////////0cOAAMAAAAAAAAAAAAAAP7//////wEAAAAAAAAA+A8AAM7//x/8/////////wMOAAEAAAAAAAAAAAAAAP7//////wAAAAAAAAAA+AcABob//z/8/////////zccwAEAAAAAAAAAAAAAAPz//////wAAAAAAAAAAQOB/AAQ2/////////////x8c8AEAAAAAAAAAAAAAAPj//////wAAAAAAAAAAQPx/AAAA/////////////w8Y/gEAAAAAAAAAAAAAAPD/////fwAAAAAAAAAA4P8/AAAA/////////////w+EGwAAAAAAAAAAAAAAAMD/////HwAAAAAAAAAA8P9/AACA/////////////x/AAwAAAAAAAAAAAAAAAID/////DwAAAAAAAAAA+P//BwaA/////////////x/AAAAAAAAAAAAAAAAAAID9////BwAAAAAAAAAA/P//D3+E/////////////z9AAAAAAAAAAAAAAAAAAAD5////BwAAAAAAAAAA/P//f////////////////x8AAAAAAAAAAAAAAAAAAADy/x8GBgAAAAAAAAAA/P/////v/8///////////z8AAAAAAAAAAAAAAAAAAAD0/w8ABgAAAAAAAAAA/v////+//4///////////z8AAAAAAAAAAAAAAAAAAADu/wcADgAAAAAAAACA//////8f/x/+/////////x8AAAAAAAAAAAAAAAAAAACI/wcALAAAAAAAAADA//////8//z/g/////////w8AAAAAAAAAAAAAAAAAAACQ/wcACAAAAAAAAADg//////9//r+A/////////wcAAAAAAAAAAAAAAAAAAAAQ/wMAAAAAAAAAAADg//////9//n8cgP///////ycAAAAAAAAAAAAAAAAAAAAA/gMAAAAAAAAAAADw////////+P9/AP///////xEAAAAAAAAAAAAAAAAAAAAA/AMAHQAAAAAAAADw////////+P//APz/f///fxAAAAAAAAAAAAAAAAAAAAAA+AcAYAAAAAAAAAD4////////+f9/APz/B///BgAAAAAAAAAAAAAAAAAAAAAA/AccgAEAAAAAAADw////////8f9/AOD/B/5/AAAAAAAAAAAAAAAAAQAAAAAA+A8eADgAAAAAAADw////////4f8/AOD/Afw/BgAAAAAAAAAAAAAAAAAAAAAA8J8PAPwCAAAAAADw////////4/8fAOD/APw/AgAAAAAAAAAAAAAAAAAAAAAAgP8PAAAAAAAAAADw////////x/8HAOB/APx/ADAAAAAAAAAAAAAAAAAAAAAAAP4PAAAAAAAAAAD4////////h/8BAOA/APz/ADAAAAAAAAAAAAAAAAAAAAAAAID/AAAAAAAAAAD4////////j/8AAMAPAMD/ATAAAAAAAAAAAAAAAAAAAAAAAAD/AQAAAAAAAAD4////////nx8AAMAPAMD/ATAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAD4////////vwcAAIAPAMD/AcAAAAAAAAAAAAAAAAAAAAAAAADgAQAAAAAAAAD4////////fwAAAIAPAMD8AQABAAAAAAAAAAAAAAAAAAAAAADAAAgAAAAAAADw////////f2AAAAAPAID4AUACAAAAAAAAAAAAAAAAAAAAAADAAe9TAAAAAADg/////////34AAAAPAEBwAAgAAAAAAAAAAAAAAAAAAAAAAAAAE+9/AAAAAADA/////////38AAAAXAEAgAAQCAAAAAAAAAAAAAAAAAAAAAAAAz///AAAAAACA/////////z8AAAASAMAAAIACAAAAAAAAAAAAAAAAAAAAAAAAyP//AQAAAACA/////////z8AAAAwAIAAAEAHAAAAAAAAAAAAAAAAAAAAAAAAgP//AwAAAAAA/v///////x8AAAAwAAADAAMBAAAAAAAAAAAAAAAAAAAAAAAAwP//fwAAAAAA/A/+/////x8AAAAAAAAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAgP///wAAAAAAEAD8/////w8AAAAAADAGwAcAAAAAAAAAAAAAAAAAAAAAAAAAgP///wEAAAAAAADA/////wcAAAAAAGAG4AEAAAAAAAAAAAAAAAAAAAAAAAAA4P///wEAAAAAAADA/////wMAAAAAAMAM+AMAAAAAAAAAAAAAAAAAAAAAAAAA4P///wMAAAAAAADg/////wEAAAAAAIAL/gMQAAAAAAAAAAAAAAAAAAAAAAAA8P///wMAAAAAAADg////fwAAAAAAAIAH/vMQAAAAAAAAAAAAAAAAAAAAAAAA8P///wcAAAAAAADg////PwAAAAAAAAAP/gMAAQAAAAAAAAAAAAAAAAAAAAAA+P///38AAAAAAADg////PwAAAAAAAAAO/DmAAwAAAAAAAAAAAAAAAAAAAAAA+P///38BAAAAAADA////HwAAAAAAAAA+/DkA8gAAAAAAAAAAAAAAAAAAAAAA8P////8fAAAAAACA////DwAAAAAAAAA8wChE/gcAAAAAAAAAAAAAAAAAAAAA+P////8/AAAAAACA////BwAAAAAAAAA4AEAA8B8AAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////BwAAAAAAAAAwAEAAxD8NAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////BwAAAAAAAADAAQAAxP+AAAAAAAAAAAAAAAAAAAAA8P//////AQAAAAAA/v//BwAAAAAAAACAHwAAwH8ABAAAAAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//BwAAAAAAAAAAQFYEAMcAAAAAAAAAAAAAAAAAAAAA4P//////AAAAAAAA/v//DwAAAAAAAAAAAAgBAIABMAAAAAAAAAAAAAAAAAAAwP//////AAAAAAAA/v//DwAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAgP////9/AAAAAAAA/P//DwAAAAAAAAAAAAAAAQQAAAAAAAAAAAAAAAAAAAAAgP////8/AAAAAAAA/v//HyAAAAAAAAAAAACAHwQAAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA/v//HyAAAAAAAAAAAADADwwAAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA////HzAAAAAAAAAAAADsDxwAAAAAAAAAAAAAAAAAAAAAAP7///8fAAAAAAAA////DzgAAAAAAAAAAAD/DxwAAAAAAAAAAAAAAAAAAAAAAPj///8fAAAAAAAA////Dz8AAAAAAAAAAAD/Pz4AAAiAAAAAAAAAAAAAAAAAAOD///8fAAAAAAAA////Ax8AAAAAAAAAAMD//z4AAABAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA////AB8AAAAAAAAAAMD//z8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAOD//38AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAPz///8BAAEAAAAAAAAAAAAAAAAAAMD///8HAAAAAAAA/P9/gA8AAAAAAAAAgP////8BAAIAAAAAAAAAAAAAAAAAAMD///8DAAAAAAAA/P//gA8AAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAMD//38AAAAAAAAA/P9/AA8AAAAAAAAAwP////8HAAAAAAAAAAAAAAAAAAAAAOD//x8AAAAAAAAA+P9/AAcAAAAAAAAA4P////8PAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAIAAAAAAAAAwP////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA+P8fAAAAAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA+P8fAAAAAAAAAAAAwP////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA8P8PAAAAAAAAAAAAgP////8/AAAAAAAAAAAAAAAAAAAAAOD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wEAAAAAAAAAwP8DAAAAAAAAAAAAAP////8fAAAAAAAAAAAAAAAAAAAAAOD//wAAAAAAAAAAwP8BAAAAAAAAAAAAAP8D/P8PAAAAAAAAAAAAAAAAAAAAAPD/fwAAAAAAAAAAwH8AAAAAAAAAAAAAgP8A2P8HAAAAAAAAAAAAAAAAAAAAAPD/OwAAAAAAAAAAgAEAAAAAAAAAAAAAAAcA6P8HAAAAAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8DAAACAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAEAAAAAAAAAAAAAAAAAPz/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAIAAAAAAAAAAAAAAAAAPj/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGgAAAA4AAAAAAAAAAAAAAAAAPg/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAPw/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAALAAAAAAAAAAAAAAAAAPwfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAIADAAAAAAAAAAAAAAAAAPgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAMABAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAP4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAIAfAAAAAAAeeADADwAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAPD/AADA/////////z8AAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAgP///wH4//////////8DAAAAAAAAAAAAAAAAAAAAADAfAAAAAAAAAAAAAADw8////wP+////////////AwAAAAAAAAAAAAAAAAAAAHA/AAAAAAAAAAA8//P//////+D/////////////HwAAAAAAAAAAAAAAAAAAAP5+AAAAAAAA5v////////////D//////////////38AAAAAAAAAAAAAAAAAAAB+AAAAAACA/////////////////////////////38AAAAAAAAAYAYA4ON/OPh/AAAAAADw/////////////////////////////x8AAAAAAADwv/EXgP////8fAAAAAADw/////////////////////////////wMAAAAAAPz///////////8HAAAAAAD+/////////////////////////////wAAAAAAAPz//////////z8AAAAAAP///////////////////////////////wAAAADA/////////////wEAAAAA8P///////////////////////////////wAAAACH////////////PwAAAPgA/////////////////////////////////wcAAAAcgP//////////fwAAAP4BwP//////////////////////////////HwAAAAAAAP7//////////wf8wD8AwP//////////////////////////////DwAAAAAA/v////////////8HAAD4////////////////////////////////HwAAAAAA+P//////////////4f///////////////////////////////////wAAAAAA/P///////////////////////////////////////////////////x8A3x8AAP7///////////////////////////////////////////////////8/////f///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////";
  var mb = Uint8Array.from(atob(MASK_B64), function (c) { return c.charCodeAt(0); });
  function onLand(lat, lon) {
    var i = Math.floor(lon + 180), j = Math.floor(90 - lat);
    if (i < 0 || i > 359 || j < 0 || j > 179) return false;
    var k = j * 360 + i;
    return ((mb[k >> 3] >> (k & 7)) & 1) === 1;
  }

  /* [Country, share weight, scatter radius (deg), [[City, lat, lon], ...]] */
  var REGIONS = [
    ["China", 11.0, 3.5, [["Shanghai", 31.2, 121.5], ["Chengdu", 30.6, 104.1], ["Beijing", 39.9, 116.4], ["Guangzhou", 23.1, 113.3], ["Wuhan", 30.6, 114.3], ["Xi'an", 34.3, 108.9]]],
    ["India", 10.0, 3.2, [["Delhi", 28.6, 77.2], ["Mumbai", 19.1, 72.9], ["Kolkata", 22.6, 88.4], ["Lucknow", 26.8, 80.9], ["Chennai", 13.1, 80.3], ["Patna", 25.6, 85.1], ["Hyderabad", 17.4, 78.5], ["Ahmedabad", 23.0, 72.6]]],
    ["United States", 3.1, 3.5, [["New York", 40.7, -74], ["Houston", 29.8, -95.4], ["Los Angeles", 34.1, -118.2], ["Chicago", 41.9, -87.6], ["Atlanta", 33.7, -84.4], ["Phoenix", 33.4, -112.1]]],
    ["Nigeria", 1.9, 1.8, [["Lagos", 6.5, 3.4], ["Kano", 12.0, 8.5], ["Abuja", 9.1, 7.5]]],
    ["Russia", 1.8, 3.5, [["Moscow", 55.8, 37.6], ["St Petersburg", 59.9, 30.3], ["Novosibirsk", 55.0, 82.9]]],
    ["Indonesia", 1.8, 1.8, [["Jakarta", -6.2, 106.8], ["Surabaya", -7.25, 112.75], ["Medan", 3.6, 98.7]]],
    ["Pakistan", 1.7, 1.8, [["Karachi", 24.9, 67.0], ["Lahore", 31.5, 74.3]]],
    ["Japan", 1.6, 1.2, [["Tokyo", 35.7, 139.7], ["Osaka", 34.7, 135.5], ["Nagoya", 35.2, 136.9]]],
    ["Brazil", 1.4, 3.0, [["São Paulo", -23.5, -46.6], ["Rio de Janeiro", -22.9, -43.2], ["Salvador", -13.0, -38.5]]],
    ["Germany", 1.0, 1.2, [["Berlin", 52.5, 13.4], ["Munich", 48.1, 11.6], ["Cologne", 50.9, 7.0]]],
    ["DR Congo", 0.9, 2.0, [["Kinshasa", -4.3, 15.3], ["Lubumbashi", -11.7, 27.5]]],
    ["Mexico", 0.85, 2.2, [["Mexico City", 19.4, -99.1], ["Guadalajara", 20.7, -103.3]]],
    ["Bangladesh", 0.8, 1.0, [["Dhaka", 23.8, 90.4], ["Chittagong", 22.3, 91.8]]],
    ["Philippines", 0.7, 1.4, [["Manila", 14.6, 121.0], ["Cebu", 10.3, 123.9]]],
    ["Italy", 0.68, 1.2, [["Rome", 41.9, 12.5], ["Milan", 45.5, 9.2]]],
    ["Ethiopia", 0.65, 1.8, [["Addis Ababa", 9.0, 38.7]]],
    ["Vietnam", 0.65, 1.4, [["Hanoi", 21.0, 105.8], ["Ho Chi Minh City", 10.8, 106.7]]],
    ["United Kingdom", 0.65, 1.0, [["London", 51.5, -0.1], ["Manchester", 53.5, -2.2]]],
    ["France", 0.62, 1.4, [["Paris", 48.9, 2.35], ["Lyon", 45.75, 4.85]]],
    ["Egypt", 0.6, 1.2, [["Cairo", 30.0, 31.2], ["Alexandria", 31.2, 29.9]]],
    ["South Africa", 0.6, 2.0, [["Johannesburg", -26.2, 28.0], ["Cape Town", -33.9, 18.4], ["Durban", -29.9, 31.0]]],
    ["Ukraine", 0.6, 1.6, [["Kyiv", 50.45, 30.5], ["Kharkiv", 50.0, 36.2]]],
    ["Thailand", 0.55, 1.4, [["Bangkok", 13.75, 100.5], ["Chiang Mai", 18.8, 99.0]]],
    ["Iran", 0.5, 2.2, [["Tehran", 35.7, 51.4], ["Mashhad", 36.3, 59.6]]],
    ["Turkey", 0.5, 1.8, [["Istanbul", 41.0, 29.0], ["Ankara", 39.9, 32.9]]],
    ["Myanmar", 0.5, 1.4, [["Yangon", 16.8, 96.2], ["Mandalay", 21.9, 96.1]]],
    ["Spain", 0.46, 1.4, [["Madrid", 40.4, -3.7], ["Barcelona", 41.4, 2.2]]],
    ["Tanzania", 0.45, 1.6, [["Dar es Salaam", -6.8, 39.3]]],
    ["Poland", 0.42, 1.2, [["Warsaw", 52.2, 21.0]]],
    ["Sudan", 0.4, 1.6, [["Khartoum", 15.5, 32.5]]],
    ["Afghanistan", 0.4, 1.4, [["Kabul", 34.5, 69.2]]],
    ["South Korea", 0.35, 0.8, [["Seoul", 37.6, 127.0]]],
    ["Kenya", 0.35, 1.2, [["Nairobi", -1.3, 36.8]]],
    ["Argentina", 0.35, 2.0, [["Buenos Aires", -34.6, -58.4], ["Córdoba", -31.4, -64.2]]],
    ["Canada", 0.32, 3.0, [["Toronto", 43.7, -79.4], ["Montréal", 45.5, -73.6], ["Vancouver", 49.3, -123.1]]],
    ["Colombia", 0.3, 1.6, [["Bogotá", 4.7, -74.1], ["Medellín", 6.2, -75.6]]],
    ["Uganda", 0.3, 1.0, [["Kampala", 0.35, 32.6]]],
    ["Mozambique", 0.3, 1.6, [["Maputo", -25.97, 32.6]]],
    ["Algeria", 0.25, 1.8, [["Algiers", 36.75, 3.06]]],
    ["Angola", 0.25, 1.6, [["Luanda", -8.8, 13.2]]],
    ["Romania", 0.25, 1.0, [["Bucharest", 44.4, 26.1]]],
    ["Iraq", 0.2, 1.4, [["Baghdad", 33.3, 44.4]]],
    ["Ghana", 0.2, 1.0, [["Accra", 5.6, -0.2]]],
    ["Morocco", 0.2, 1.2, [["Casablanca", 33.6, -7.6]]],
    ["Peru", 0.2, 1.6, [["Lima", -12.05, -77.0]]],
    ["Venezuela", 0.2, 1.4, [["Caracas", 10.5, -66.9]]],
    ["Côte d'Ivoire", 0.2, 1.0, [["Abidjan", 5.3, -4.0]]],
    ["Cameroon", 0.2, 1.2, [["Douala", 4.05, 9.7]]],
    ["Malaysia", 0.2, 1.0, [["Kuala Lumpur", 3.1, 101.7]]],
    ["Australia", 0.18, 3.0, [["Sydney", -33.9, 151.2], ["Melbourne", -37.8, 145.0]]],
    ["Kazakhstan", 0.17, 2.0, [["Almaty", 43.2, 76.9]]],
    ["Netherlands", 0.16, 0.5, [["Amsterdam", 52.4, 4.9]]],
    ["Saudi Arabia", 0.15, 1.8, [["Riyadh", 24.7, 46.7]]],
    ["Sri Lanka", 0.15, 0.6, [["Colombo", 6.9, 79.9]]],
    ["Yemen", 0.14, 1.0, [["Sana'a", 15.4, 44.2]]],
    ["Zimbabwe", 0.14, 1.0, [["Harare", -17.8, 31.05]]],
    ["Chile", 0.12, 1.2, [["Santiago", -33.45, -70.67]]],
    ["Syria", 0.12, 1.0, [["Damascus", 33.5, 36.3]]],
    ["Nepal", 0.1, 0.8, [["Kathmandu", 27.7, 85.3]]],
    ["Sweden", 0.09, 1.5, [["Stockholm", 59.3, 18.1]]]
  ];

  var cum = [], tot = 0;
  REGIONS.forEach(function (r) { tot += r[1]; cum.push(tot); });
  var RATE = 62e6 / (365.2425 * 86400);

  function scatter(r, place) {
    for (var t = 0; t < 14; t++) {
      var a = Math.random() * 6.2832, d = Math.sqrt(Math.random()) * r[2];
      var la = place[1] + Math.sin(a) * d;
      var lo = place[2] + Math.cos(a) * d / Math.max(0.3, Math.cos(place[1] * Math.PI / 180));
      if (la > -85 && la < 85 && onLand(la, lo)) return [la, lo];
    }
    return [place[1], place[2]];
  }

  function pickEvent() {
    var u = Math.random() * tot, lo = 0, hi = cum.length - 1;
    while (lo < hi) {
      var m = (lo + hi) >> 1;
      if (cum[m] < u) lo = m + 1;
      else hi = m;
    }
    var r = REGIONS[lo];
    var place = r[3][Math.floor(Math.random() * r[3].length)];
    var p = scatter(r, place);
    return { ri: lo, country: r[0], place: place[0], lat: p[0], lon: p[1] };
  }

  function toVec(lat, lon) {
    var a = lat * Math.PI / 180, o = lon * Math.PI / 180;
    return [Math.cos(a) * Math.sin(o), Math.sin(a), Math.cos(a) * Math.cos(o)];
  }

  function sunState(ms) {
    var d = new Date(ms), y = d.getUTCFullYear();
    var doy = Math.floor((ms - Date.UTC(y, 0, 1)) / 864e5) + 1;
    var hr = d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600;
    var g = 2 * Math.PI / 365 * (doy - 1 + (hr - 12) / 24);
    var eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    var dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    var lon = (720 - hr * 60 - eq) / 4;
    lon = ((lon + 540) % 360 + 360) % 360 - 180;
    return { lat: dec * 180 / Math.PI, lon: lon };
  }

  /* ---------- three.js scene ---------- */
  var fb = $("fallback"), renderer, canvasEl = $("gl");
  function showApp() { app.classList.remove("pre"); }

  if (!window.THREE) {
    fb.style.display = "grid";
    return;
  }

  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true });
  } catch (e) {
    fb.style.display = "grid";
    return;
  }

  canvasEl.addEventListener("webglcontextlost", function (e) {
    e.preventDefault();
    fb.style.display = "grid";
  });
  canvasEl.addEventListener("webglcontextrestored", function () {
    fb.style.display = "none";
    resize();
  });

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(35, 1, 0.1, 200);
  var holder = new THREE.Group();
  scene.add(holder);
  var globe = new THREE.Group();
  holder.add(globe);

  var V3 = function () { return { value: new THREE.Vector3() }; };
  var sunU = { value: new THREE.Vector3(1, 0, 0) }, nightU = { value: 1 };
  var uNC = V3(), uDC = V3(), uWarm = V3(), uLN = V3(), uLD = V3(), uC1 = V3(), uC2 = V3(), uAC = V3(), uLC = V3();
  var uAdd = { value: 1 }, uAA = { value: 0.5 }, uLA = { value: 0.9 };
  var pxU = { value: 2 }, pxEv = { value: 30 }, pxSel = { value: 44 }, refU = { value: 4.2 }, timeU = { value: 0 }, lifeU = { value: 7 };

  var body = new THREE.Mesh(
    new THREE.SphereGeometry(0.992, 72, 54),
    new THREE.ShaderMaterial({
      uniforms: { uSun: sunU, uNight: nightU, uNC: uNC, uDC: uDC, uWarm: uWarm },
      vertexShader: "varying vec3 vL;void main(){vL=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
      fragmentShader: "uniform vec3 uSun,uNC,uDC,uWarm;uniform float uNight;varying vec3 vL;void main(){float d=dot(vL,uSun);float day=mix(1.0,smoothstep(-0.12,0.2,d),uNight);vec3 c=mix(uNC,uDC,day);c+=uWarm*exp(-pow(d/0.07,2.0))*uNight;gl_FragColor=vec4(c,1.0);}"
    })
  );
  globe.add(body);

  /* graticule */
  var gp = [];
  for (var la = -60; la <= 60; la += 30) {
    for (var lo = -180; lo < 180; lo += 4) {
      var a = toVec(la, lo), b = toVec(la, lo + 4);
      gp.push(a[0] * 1.002, a[1] * 1.002, a[2] * 1.002, b[0] * 1.002, b[1] * 1.002, b[2] * 1.002);
    }
  }
  for (var lo2 = -180; lo2 < 180; lo2 += 30) {
    for (var la2 = -84; la2 < 84; la2 += 4) {
      var c = toVec(la2, lo2), d = toVec(la2 + 4, lo2);
      gp.push(c[0] * 1.002, c[1] * 1.002, c[2] * 1.002, d[0] * 1.002, d[1] * 1.002, d[2] * 1.002);
    }
  }
  var ggeo = new THREE.BufferGeometry();
  ggeo.setAttribute("position", new THREE.Float32BufferAttribute(gp, 3));
  var gmat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.08, color: 0x9fb4d8, depthWrite: false });
  globe.add(new THREE.LineSegments(ggeo, gmat));

  /* land dots */
  var pts = [], N = 56000, ga = Math.PI * (3 - Math.sqrt(5));
  for (var k = 0; k < N; k++) {
    var y = 1 - 2 * (k + 0.5) / N, rr = Math.sqrt(1 - y * y), ph = k * ga, x = Math.cos(ph) * rr, z = Math.sin(ph) * rr;
    if (onLand(Math.asin(y) * 180 / Math.PI, Math.atan2(x, z) * 180 / Math.PI)) pts.push(x, y, z);
  }
  var landGeo = new THREE.BufferGeometry();
  landGeo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  globe.add(new THREE.Points(landGeo, new THREE.ShaderMaterial({
    uniforms: { uSun: sunU, uNight: nightU, uPx: pxU, uRef: refU, uLN: uLN, uLD: uLD },
    transparent: true,
    depthWrite: false,
    vertexShader: "uniform vec3 uSun;uniform float uNight,uPx,uRef;varying float vDay;void main(){vec3 n=normalize(position);vDay=mix(1.0,smoothstep(-0.12,0.2,dot(n,uSun)),uNight);vec4 mv=modelViewMatrix*vec4(position*1.001,1.0);gl_PointSize=uPx*uRef/-mv.z;gl_Position=projectionMatrix*mv;}",
    fragmentShader: "uniform vec3 uLN,uLD;varying float vDay;void main(){float d=length(gl_PointCoord-0.5)*2.0;if(d>1.0)discard;float a=smoothstep(1.0,0.35,d);vec3 c=mix(uLN,uLD,vDay);gl_FragColor=vec4(c,a*mix(0.88,0.98,vDay));}"
  })));

  /* night lights near large cities */
  var lp = [];
  REGIONS.forEach(function (r) {
    r[3].forEach(function (pl) {
      var n = Math.round(4 + r[1] * 3);
      for (var i = 0; i < n; i++) {
        var q = i ? scatter([0, 0, r[2] * 0.35], pl) : [pl[1], pl[2]];
        var v = toVec(q[0], q[1]);
        lp.push(v[0], v[1], v[2]);
      }
    });
  });
  var lgeo = new THREE.BufferGeometry();
  lgeo.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
  var lmat = new THREE.ShaderMaterial({
    uniforms: { uSun: sunU, uNight: nightU, uPx: pxU, uRef: refU, uLC: uLC, uLA: uLA, uAdd: uAdd },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: "uniform vec3 uSun;uniform float uNight,uPx,uRef;varying float vN;void main(){vec3 n=normalize(position);vN=mix(0.0,1.0-smoothstep(-0.12,0.2,dot(n,uSun)),uNight);vec4 mv=modelViewMatrix*vec4(position*1.003,1.0);gl_PointSize=uPx*uRef/-mv.z*1.25;gl_Position=projectionMatrix*mv;}",
    fragmentShader: "uniform vec3 uLC;uniform float uLA,uAdd;varying float vN;void main(){float d=length(gl_PointCoord-0.5)*2.0;if(d>1.0)discard;float a=exp(-d*d*3.0)*vN*uLA;gl_FragColor=uAdd>0.5?vec4(uLC*a,a):vec4(uLC,a);}"
  });
  globe.add(new THREE.Points(lgeo, lmat));

  /* events */
  var MAX = 2200, evPos = new Float32Array(MAX * 3), evBirth = new Float32Array(MAX).fill(-1e6), evIdx = 0;
  var evGeo = new THREE.BufferGeometry();
  var posAttr = new THREE.BufferAttribute(evPos, 3).setUsage(THREE.DynamicDrawUsage);
  var birthAttr = new THREE.BufferAttribute(evBirth, 1).setUsage(THREE.DynamicDrawUsage);
  evGeo.setAttribute("position", posAttr);
  evGeo.setAttribute("aBirth", birthAttr);
  var evMat = new THREE.ShaderMaterial({
    uniforms: { uTime: timeU, uLife: lifeU, uPx: pxEv, uRef: refU, uC1: uC1, uC2: uC2, uAdd: uAdd },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: "uniform float uTime,uLife,uPx,uRef;attribute float aBirth;varying float vAge;void main(){vAge=(uTime-aBirth)/uLife;vec4 mv=modelViewMatrix*vec4(position*1.006,1.0);gl_PointSize=(vAge<0.0||vAge>1.0)?0.0:uPx*uRef/-mv.z;gl_Position=projectionMatrix*mv;}",
    fragmentShader: "uniform vec3 uC1,uC2;uniform float uAdd;varying float vAge;void main(){if(vAge<0.0||vAge>1.0)discard;float d=length(gl_PointCoord-0.5)*2.0;float r=0.11*(1.0+1.8*exp(-vAge*16.0));float core=smoothstep(r,r*0.4,d)*(1.0-smoothstep(0.55,1.0,vAge));float glow=exp(-d*d*9.0)*0.35*(1.0-smoothstep(0.0,0.7,vAge));float rr=mix(0.12,0.95,1.0-pow(1.0-vAge,3.0));float ring=smoothstep(0.07,0.0,abs(d-rr))*(1.0-vAge)*0.85;float a=clamp(core+glow+ring,0.0,1.0);vec3 c=mix(uC1,uC2,smoothstep(0.0,0.4,vAge));gl_FragColor=uAdd>0.5?vec4(c*a,a):vec4(c,a);}"
  });
  var evPts = new THREE.Points(evGeo, evMat);
  evPts.frustumCulled = false;
  globe.add(evPts);

  /* selection marker */
  var selGeo = new THREE.BufferGeometry();
  selGeo.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 1], 3));
  var selPts = new THREE.Points(selGeo, new THREE.ShaderMaterial({
    uniforms: { uTime: timeU, uPx: pxSel, uRef: refU, uC1: uC1, uAdd: uAdd },
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    vertexShader: "uniform float uPx,uRef;void main(){vec4 mv=modelViewMatrix*vec4(position*1.008,1.0);gl_PointSize=uPx*uRef/-mv.z;gl_Position=projectionMatrix*mv;}",
    fragmentShader: "uniform float uTime,uAdd;uniform vec3 uC1;void main(){float d=length(gl_PointCoord-0.5)*2.0;float p=fract(uTime*0.6);float r=mix(0.25,0.95,p);float ring=smoothstep(0.06,0.0,abs(d-r))*(1.0-p);float ring2=smoothstep(0.04,0.0,abs(d-0.28))*0.9;float core=smoothstep(0.1,0.04,d);float a=clamp(ring+ring2+core,0.0,1.0);gl_FragColor=uAdd>0.5?vec4(uC1*a,a):vec4(uC1,a);}"
  }));
  selPts.frustumCulled = false;
  selPts.visible = false;
  globe.add(selPts);

  /* atmosphere + stars */
  var atmMat = new THREE.ShaderMaterial({
    uniforms: { uAC: uAC, uAdd: uAdd, uAA: uAA },
    transparent: true,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    vertexShader: "varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader: "uniform vec3 uAC;uniform float uAdd,uAA;varying vec3 vN;void main(){float i=pow(max(0.0,0.70-dot(vN,vec3(0.0,0.0,1.0))),3.2);gl_FragColor=uAdd>0.5?vec4(uAC,1.0)*i*uAA:vec4(uAC,i*uAA);}"
  });
  holder.add(new THREE.Mesh(new THREE.SphereGeometry(1.13, 64, 48), atmMat));

  var sp = [];
  for (var s = 0; s < 900; s++) {
    var u = Math.random() * 2 - 1, t = Math.random() * 6.2832, q = Math.sqrt(1 - u * u);
    sp.push(40 * q * Math.cos(t), 40 * u, 40 * q * Math.sin(t));
  }
  var sg = new THREE.BufferGeometry();
  sg.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
  var stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0x8fa0c0, size: 1.3, sizeAttenuation: false, transparent: true, opacity: 0.5, depthWrite: false }));
  scene.add(stars);

  /* ---------- theme ---------- */
  var THEMES = {
    dark: { bg: 0x05070c, nc: [0.020, 0.032, 0.060], dc: [0.070, 0.115, 0.190], warm: [0.0605, 0.033, 0.0132], ln: [0.42, 0.54, 0.76], ld: [0.76, 0.86, 0.98], c1: [1, 0.95, 0.82], c2: [0.95, 0.78, 0.45], ac: [0.26, 0.44, 0.80], aa: 0.5, lc: [1, 0.82, 0.5], la: 0.85, grat: 0x9fb4d8, gop: 0.09, add: 1 },
    light: { bg: 0xeceff5, nc: [0.66, 0.71, 0.83], dc: [0.93, 0.96, 1.0], warm: [0.05, 0.02, -0.03], ln: [0.14, 0.22, 0.40], ld: [0.18, 0.28, 0.50], c1: [0.72, 0.40, 0.04], c2: [0.58, 0.30, 0.02], ac: [0.35, 0.55, 0.95], aa: 0.5, lc: [0.85, 0.5, 0.1], la: 0.55, grat: 0x2a3a5c, gop: 0.1, add: 0 }
  };
  var theme = "dark";
  function applyTheme(m) {
    theme = m;
    var T = THEMES[m];
    document.documentElement.setAttribute("data-theme", m);
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", m === "dark" ? "#05070c" : "#eceff5");
    renderer.setClearColor(T.bg, 1);
    [[uNC, T.nc], [uDC, T.dc], [uWarm, T.warm], [uLN, T.ln], [uLD, T.ld], [uC1, T.c1], [uC2, T.c2], [uAC, T.ac], [uLC, T.lc]].forEach(function (p) {
      p[0].value.set(p[1][0], p[1][1], p[1][2]);
    });
    uAA.value = T.aa;
    uAdd.value = T.add;
    uLA.value = T.la;
    gmat.color.setHex(T.grat);
    gmat.opacity = T.gop;
    var bl = T.add ? THREE.AdditiveBlending : THREE.NormalBlending;
    evMat.blending = atmMat.blending = lmat.blending = selPts.material.blending = bl;
    stars.visible = !!T.add;
    $("bTheme").setAttribute("aria-label", m === "dark" ? "Switch to light mode" : "Switch to dark mode");
    try { localStorage.setItem("earthtime-theme", m); } catch (e) {}
    drawPulse();
  }
  var saved = null;
  try { saved = localStorage.getItem("earthtime-theme"); } catch (e) {}
  var initial = (saved === "light" || saved === "dark")
    ? saved
    : (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

  /* ---------- view ---------- */
  var view = { zoom: 1.5 }, baseDist = 4.2, dpr = 1, mobile = false;
  var cv = renderer.domElement, TAN = Math.tan(17.5 * Math.PI / 180);
  globe.rotation.order = "XYZ";
  var s00 = sunState(Date.now());
  globe.rotation.y = -(s00.lon + 55) * Math.PI / 180;
  globe.rotation.x = 0.38;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function applyZoom() {
    camera.position.set(0, 0, baseDist * view.zoom);
    camera.updateProjectionMatrix();
  }
  function resize() {
    var w = cv.clientWidth || 800, h = cv.clientHeight || 600;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    var land = h <= 500 && w > h && w <= 1000;
    mobile = w <= 900 && !land;
    var tb = document.querySelector(".top").getBoundingClientRect();
    var cn = document.querySelector(".counter").getBoundingClientRect();
    var pn = $("panel").getBoundingClientRect();
    var dk = document.querySelector(".dock").getBoundingClientRect();
    var topRes, botRes, left, right;
    if (mobile) {
      topRes = Math.max(tb.bottom, cn.bottom) + 8;
      botRes = h - Math.min(dk.top, pn.top) + 8;
      left = w * 0.03;
      right = w * 0.97;
    } else {
      topRes = tb.bottom + 4;
      botRes = h - dk.top + 8;
      left = cn.right + 16;
      right = pn.left - 16;
    }
    var freeW = right - left, freeH = h - topRes - botRes;
    var dia = clamp(Math.min(freeW, freeH) * 0.98, 200, 2600);
    baseDist = h / (dia * TAN);
    refU.value = baseDist;
    var wpp = 2 * baseDist * TAN / h;
    holder.position.set(((left + right) / 2 - w / 2) * wpp, ((botRes - topRes) / 2) * wpp, 0);
    var sc = dia / 650;
    pxU.value = clamp(2.7 * sc, 1.85, 4.2) * dpr;
    pxEv.value = clamp(34 * sc, 22, 64) * dpr;
    pxSel.value = clamp(46 * sc, 34, 74) * dpr;
    applyZoom();
    drawPulse();
  }
  window.addEventListener("resize", resize);

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var spinHold = 0, dragging = false, ptrs = new Map(), pinch = 0;
  function hold(ms) { spinHold = performance.now() + ms; }

  cv.addEventListener("pointerdown", function (e) {
    cv.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    dragging = true;
    hold(3500);
    if (window.gsap) {
      gsap.killTweensOf(globe.rotation);
      gsap.killTweensOf(view);
    }
    if (ptrs.size === 2) {
      var a = Array.from(ptrs.values());
      pinch = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
    }
  });

  cv.addEventListener("pointermove", function (e) {
    var p = ptrs.get(e.pointerId);
    if (!p) return;
    var dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    hold(3500);
    if (ptrs.size === 2) {
      var a = Array.from(ptrs.values()), dd = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
      if (pinch) {
        view.zoom = clamp(view.zoom * pinch / dd, 0.5, 1.5);
        applyZoom();
      }
      pinch = dd;
      return;
    }
    var k = 0.0055 * Math.min(1.3, view.zoom + 0.2);
    globe.rotation.y += dx * k;
    globe.rotation.x = clamp(globe.rotation.x + dy * k, -1.25, 1.25);
  });

  function up(e) {
    ptrs.delete(e.pointerId);
    pinch = 0;
    if (!ptrs.size) dragging = false;
    hold(3500);
  }
  cv.addEventListener("pointerup", up);
  cv.addEventListener("pointercancel", up);
  cv.addEventListener("wheel", function (e) {
    e.preventDefault();
    if (window.gsap) gsap.killTweensOf(view);
    view.zoom = clamp(view.zoom * (1 + e.deltaY * 0.0012), 0.5, 1.5);
    applyZoom();
    hold(3500);
  }, { passive: false });

  function flyTo(lat, lon, z) {
    var ty = -lon * Math.PI / 180, cur = globe.rotation.y;
    ty += Math.round((cur - ty) / (2 * Math.PI)) * 2 * Math.PI;
    var tx = clamp(lat * Math.PI / 180 * 0.85, -1.1, 1.1);
    hold(14000);
    if (window.gsap && !reduce) {
      gsap.to(globe.rotation, { y: ty, x: tx, duration: 1.6, ease: "power3.inOut", overwrite: true });
      gsap.to(view, { zoom: z, duration: 1.6, ease: "power3.inOut", onUpdate: applyZoom, overwrite: true });
    } else {
      globe.rotation.y = ty;
      globe.rotation.x = tx;
      view.zoom = z;
      applyZoom();
    }
  }

  function resetView() {
    closeDetail();
    var s = sunState(Date.now());
    var ty = -(s.lon + 55) * Math.PI / 180, cur = globe.rotation.y;
    ty += Math.round((cur - ty) / (2 * Math.PI)) * 2 * Math.PI;
    hold(2500);
    if (window.gsap && !reduce) {
      gsap.to(globe.rotation, { y: ty, x: 0.38, duration: 1.3, ease: "power3.inOut", overwrite: true });
      gsap.to(view, { zoom: 1, duration: 1.3, ease: "power3.inOut", onUpdate: applyZoom, overwrite: true });
    } else {
      globe.rotation.y = ty;
      globe.rotation.x = 0.38;
      view.zoom = 1;
      applyZoom();
    }
  }

  /* ---------- state, sound, events ---------- */
  var spin = !reduce, paused = false, speed = 1, started = false, soundOn = false, audio = null, lastSnd = 0;
  var fmt = function (n) { return Math.floor(n).toLocaleString("en-US"); };
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function expo(r) { return -Math.log(1 - Math.random()) / r; }

  var SCALE = [0, 2, 4, 7, 9];
  function ping(lon) {
    if (!soundOn || speed !== 1 || !audio) return;
    var t = audio.currentTime;
    if (t - lastSnd < 0.18) return;
    lastSnd = t;
    var idx = clamp(Math.floor((lon + 180) / 360 * 15), 0, 14);
    var semis = SCALE[idx % 5] + 12 * Math.floor(idx / 5);
    var f = 196 * Math.pow(2, semis / 12);
    var o = audio.createOscillator(), g = audio.createGain();
    o.type = "sine";
    o.frequency.value = f;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.045, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
    if (audio.createStereoPanner) {
      var pan = audio.createStereoPanner();
      pan.pan.value = clamp(lon / 180, -0.8, 0.8);
      o.connect(g);
      g.connect(pan);
      pan.connect(audio.destination);
    } else {
      o.connect(g);
      g.connect(audio.destination);
    }
    o.start(t);
    o.stop(t + 2.5);
  }

  var pending = [], nextAt = 0, buckets = new Array(60).fill(0), lastSec = -1;
  function spawn(now) {
    var e = pickEvent(), v = toVec(e.lat, e.lon), i = evIdx;
    evIdx = (evIdx + 1) % MAX;
    evPos[i * 3] = v[0];
    evPos[i * 3 + 1] = v[1];
    evPos[i * 3 + 2] = v[2];
    evBirth[i] = now;
    posAttr.needsUpdate = true;
    birthAttr.needsUpdate = true;
    buckets[59]++;
    var lt = new Date(Date.now() + e.lon / 15 * 3600e3);
    e.local = pad(lt.getUTCHours()) + ":" + pad(lt.getUTCMinutes());
    pending.push(e);
    if (pending.length > 12) pending.shift();
    ping(e.lon);
  }

  /* ---------- panels ---------- */
  var feed = $("feed"), ctry = $("ctry");
  function flushFeed() {
    if (!pending.length) return;
    pending.splice(0).slice(-5).forEach(function (e) {
      var li = document.createElement("li");
      li.innerHTML = '<button type="button" class="row" data-ri="' + e.ri + '" data-lat="' + e.lat.toFixed(2) + '" data-lon="' + e.lon.toFixed(2) + '" data-place="' + esc(e.place) + '"><span class="t">' + e.local + '</span><span class="p">' + esc(e.country) + '<small>Near ' + esc(e.place) + '</small></span><span class="go" aria-hidden="true">›</span></button>';
      feed.insertBefore(li, feed.firstChild);
    });
    while (feed.children.length > 14) feed.removeChild(feed.lastChild);
  }

  var order = REGIONS.map(function (r, i) { return i; }).sort(function (a, b) { return REGIONS[b][1] - REGIONS[a][1]; });
  var maxW = REGIONS[order[0]][1], cvEls = [];
  order.forEach(function (ri) {
    var r = REGIONS[ri], li = document.createElement("li");
    li.dataset.name = r[0].toLowerCase();
    li.innerHTML = '<button type="button" class="row crow" data-ri="' + ri + '"><span class="n">' + esc(r[0]) + '</span><span class="v">0</span><span class="bar"><u style="width:' + (r[1] / maxW * 100).toFixed(1) + '%"></u></span></button>';
    ctry.appendChild(li);
    cvEls.push([ri, li.querySelector(".v"), li]);
  });

  $("ctrySearch").addEventListener("input", function (e) {
    var q = e.target.value.trim().toLowerCase(), shown = 0;
    for (var i = 0; i < cvEls.length; i++) {
      var li = cvEls[i][2];
      var match = !q || li.dataset.name.indexOf(q) !== -1;
      li.hidden = !match;
      if (match) shown++;
    }
    $("ctryEmpty").hidden = shown > 0;
  });

  function secsToday() {
    var n = Date.now(), d = new Date(n);
    return (n - Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())) / 1000;
  }

  var tabFeed = $("tabFeed"), tabCtry = $("tabCtry");
  function setTab(which) {
    var f = which === "feed";
    tabFeed.setAttribute("aria-selected", f);
    tabCtry.setAttribute("aria-selected", !f);
    $("feedWrap").hidden = !f;
    $("ctryWrap").hidden = f;
  }
  function setSheet(open) {
    app.dataset.sheet = open ? "open" : "closed";
    $("handle").setAttribute("aria-expanded", String(open));
  }
  tabFeed.addEventListener("click", function () { setTab("feed"); if (mobile) setSheet(true); });
  tabCtry.addEventListener("click", function () { setTab("ctry"); if (mobile) setSheet(true); });
  $("handle").addEventListener("click", function () { setSheet(app.dataset.sheet !== "open"); });

  var sel = null;
  function select(ri, lat, lon, place, fromCountry) {
    sel = { ri: ri, lon: lon, lat: lat };
    var r = REGIONS[ri];
    $("dName").textContent = r[0];
    $("dWhere").textContent = fromCountry ? "Largest city: " + place : "Near " + place;
    var v = toVec(lat, lon);
    selGeo.attributes.position.setXYZ(0, v[0], v[1], v[2]);
    selGeo.attributes.position.needsUpdate = true;
    selPts.visible = true;
    $("detail").hidden = false;
    updateDetail();
    flyTo(lat, lon, mobile ? 0.78 : 0.82);
    if (mobile) setSheet(false);
  }
  function closeDetail() {
    sel = null;
    selPts.visible = false;
    $("detail").hidden = true;
  }
  $("dClose").addEventListener("click", closeDetail);
  feed.addEventListener("click", function (e) {
    var b = e.target.closest(".row");
    if (!b) return;
    select(+b.dataset.ri, +b.dataset.lat, +b.dataset.lon, b.dataset.place, false);
  });
  ctry.addEventListener("click", function (e) {
    var b = e.target.closest(".row");
    if (!b) return;
    var ri = +b.dataset.ri, p = REGIONS[ri][3][0];
    select(ri, p[1], p[2], p[0], true);
  });
  function updateDetail() {
    if (!sel) return;
    var r = REGIONS[sel.ri], share = r[1] / tot;
    $("dToday").textContent = fmt(share * RATE * secsToday());
    $("dDay").textContent = fmt(share * RATE * 86400);
    $("dShare").textContent = (share * 100).toFixed(share < 0.01 ? 2 : 1) + "%";
    var lt = new Date(Date.now() + sel.lon / 15 * 3600e3);
    $("dLocal").textContent = pad(lt.getUTCHours()) + ":" + pad(lt.getUTCMinutes());
  }

  /* pulse chart */
  var pcv = $("pulse"), pctx = pcv.getContext("2d");
  function drawPulse() {
    var w = pcv.clientWidth, h = pcv.clientHeight;
    if (!w || !h) return;
    var r = Math.min(window.devicePixelRatio || 1, 2);
    if (pcv.width !== Math.round(w * r)) {
      pcv.width = Math.round(w * r);
      pcv.height = Math.round(h * r);
    }
    pctx.setTransform(r, 0, 0, r, 0, 0);
    pctx.clearRect(0, 0, w, h);
    var cs = getComputedStyle(document.documentElement);
    var col = cs.getPropertyValue("--ember").trim(), ln = cs.getPropertyValue("--line").trim();
    var mx = Math.max(4, Math.max.apply(null, buckets)), bw = w / 60;
    for (var i = 0; i < 60; i++) {
      var v = buckets[i];
      pctx.globalAlpha = v ? (0.3 + 0.7 * i / 59) : 1;
      pctx.fillStyle = v ? col : ln;
      var bh = v ? Math.max(3, v / mx * (h - 2)) : 2;
      pctx.fillRect(i * bw + 0.5, h - bh, Math.max(1, bw - 1.5), bh);
    }
    pctx.globalAlpha = 1;
  }

  /* ---------- controls ---------- */
  function updateStatusBadge() {
    var badge = $("statusBadge");
    if (paused) badge.textContent = "Paused";
    else if (speed > 1) badge.textContent = speed + "×";
    else badge.textContent = "Live";
  }

  var spdBtns = document.querySelectorAll("#speed button");
  function setSpeed(n) {
    speed = n;
    lifeU.value = n === 1 ? 7 : n === 10 ? 4.5 : 2.6;
    spdBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(+b.dataset.s === n)); });
    $("modeNote").textContent = n === 1 ? "" : "Lights are sped up " + n + "×. Totals stay real-time.";
    updateStatusBadge();
  }
  spdBtns.forEach(function (b) {
    b.addEventListener("click", function () { setSpeed(+b.dataset.s); });
  });

  function setPause(v) {
    paused = v;
    if (v) app.dataset.paused = "1";
    else delete app.dataset.paused;
    $("bPause").setAttribute("aria-pressed", String(v));
    $("bPause").textContent = v ? "Resume" : "Pause";
    updateStatusBadge();
  }
  $("bPause").addEventListener("click", function () { setPause(!paused); });
  $("bReset").addEventListener("click", resetView);

  function toggleTheme() { applyTheme(theme === "dark" ? "light" : "dark"); }
  $("bTheme").addEventListener("click", toggleTheme);

  function toggleSound() {
    soundOn = !soundOn;
    $("bSound").setAttribute("aria-pressed", String(soundOn));
    if (soundOn) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!audio && AC) {
        try { audio = new AC(); } catch (e) { audio = null; }
      }
      if (audio && audio.state === "suspended") audio.resume();
      if (!audio) {
        soundOn = false;
        $("bSound").setAttribute("aria-pressed", "false");
      }
    }
  }
  $("bSound").addEventListener("click", toggleSound);

  function setQuiet(v) {
    if (v) app.dataset.quiet = "1";
    else delete app.dataset.quiet;
  }
  $("bQuiet").addEventListener("click", function () { setQuiet(true); });
  $("bUnquiet").addEventListener("click", function () { setQuiet(false); });

  var about = $("about");
  function openAbout() {
    try { about.showModal(); } catch (e) { about.setAttribute("open", ""); }
  }
  function closeAbout() {
    try { about.close(); } catch (e) { about.removeAttribute("open"); }
  }
  document.querySelectorAll("[data-about]").forEach(function (b) { b.addEventListener("click", openAbout); });
  $("bAbout").addEventListener("click", openAbout);
  $("abClose").addEventListener("click", closeAbout);
  about.addEventListener("click", function (e) { if (e.target === about) closeAbout(); });

  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key, tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") {
      if (k === "Escape") e.target.blur();
      return;
    }
    if (introTl && introOn) { introSkip(); return; }
    if (k === " " && tag === "button") return;
    if (k === " ") { e.preventDefault(); setPause(!paused); }
    else if (k === "1") setSpeed(1);
    else if (k === "2") setSpeed(10);
    else if (k === "3") setSpeed(60);
    else if (k === "r" || k === "R") resetView();
    else if (k === "t" || k === "T") toggleTheme();
    else if (k === "m" || k === "M") toggleSound();
    else if (k === "q" || k === "Q") setQuiet(app.dataset.quiet !== "1");
    else if (k === "?" || k === "/") openAbout();
    else if (k === "Escape") {
      if (sel) closeDetail();
      if (app.dataset.quiet === "1") setQuiet(false);
    }
  });

  $("perSec").textContent = RATE.toFixed(2);
  $("perMin").textContent = fmt(RATE * 60);

  /* ---------- intro ---------- */
  var intro = $("intro"), introTl = null, introOn = false, seen = false;
  try { seen = sessionStorage.getItem("et-intro") === "1"; } catch (e) {}

  function revealUI() {
    started = true;
    showApp();
    if (window.gsap && !reduce) {
      gsap.fromTo(".reveal", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: "power2.out", clearProps: "opacity,transform" });
    }
  }
  function introSkip() {
    if (introTl && introOn) introTl.seek("reveal");
  }
  function runIntro() {
    if (!window.gsap || reduce || seen) {
      app.classList.remove("pre");
      started = true;
      if (window.gsap && !reduce) {
        view.zoom = 1.25;
        gsap.to(view, { zoom: 1, duration: 2, ease: "power3.out", onUpdate: applyZoom });
      } else {
        view.zoom = 1;
        applyZoom();
      }
      return;
    }
    try { sessionStorage.setItem("et-intro", "1"); } catch (e) {}
    app.classList.add("pre");
    intro.classList.add("on");
    introOn = true;
    gsap.set(["#i1", "#i2", "#i3"], { y: 14 });
    introTl = gsap.timeline();
    introTl.to("#i1", { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, 0.3)
      .to("#i2", { opacity: 1, y: 0, duration: 1.1, ease: "power2.out" }, 1.7)
      .to("#i3", { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, 3.3)
      .addLabel("reveal", 5.0)
      .call(function () { introOn = false; revealUI(); }, null, "reveal")
      .to(intro, { opacity: 0, duration: 1.3, ease: "power1.inOut", onComplete: function () { intro.classList.remove("on"); intro.style.opacity = ""; } }, "reveal")
      .to(view, { zoom: 1, duration: 3.2, ease: "power3.out", onUpdate: applyZoom }, "reveal");
  }
  intro.addEventListener("click", introSkip);
  $("skip").addEventListener("click", function (e) { e.stopPropagation(); introSkip(); });

  /* ---------- loop ---------- */
  var t0 = performance.now(), prev = t0, sunAt = 0, lastPanel = 0;
  function tick() {
    var d = new Date(), y = d.getUTCFullYear(), sd = Date.UTC(y, d.getUTCMonth(), d.getUTCDate());
    $("utc").textContent = pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes()) + ":" + pad(d.getUTCSeconds());
    $("dateTxt").textContent = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
    $("today").textContent = fmt((d.getTime() - sd) / 1000 * RATE);
    $("year").textContent = fmt((d.getTime() - Date.UTC(y, 0, 1)) / 1000 * RATE);
    var st = secsToday() * RATE;
    for (var i = 0; i < cvEls.length; i++) cvEls[i][1].textContent = fmt(st * REGIONS[cvEls[i][0]][1] / tot);
    updateDetail();
  }

  function frame(nowMs) {
    var now = (nowMs - t0) / 1000, dt = Math.min(0.1, (nowMs - prev) / 1000);
    prev = nowMs;
    timeU.value = now;
    if (started && !paused) {
      var rate = RATE * speed;
      if (nextAt < now - 2 || nextAt === 0) nextAt = now + expo(rate);
      var guard = 0;
      while (nextAt <= now && guard++ < 260) {
        spawn(nextAt);
        nextAt += expo(rate);
      }
    }
    var sec = Math.floor(now);
    if (sec !== lastSec) {
      lastSec = sec;
      buckets.push(0);
      buckets.shift();
      drawPulse();
    }
    if (spin && !dragging && !paused && nowMs > spinHold) {
      globe.rotation.y -= dt * (app.dataset.quiet === "1" ? 0.06 : 0.04);
    }
    if (now - sunAt > 1) {
      sunAt = now;
      var s = sunState(Date.now()), v = toVec(s.lat, s.lon);
      sunU.value.set(v[0], v[1], v[2]);
      $("sunAt").textContent = Math.abs(s.lat).toFixed(1) + "°" + (s.lat >= 0 ? "N" : "S") + " " + Math.abs(s.lon).toFixed(1) + "°" + (s.lon >= 0 ? "E" : "W");
    }
    if (now - lastPanel > 0.25) {
      lastPanel = now;
      tick();
      flushFeed();
    }
    stars.rotation.y = globe.rotation.y * 0.05;
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  applyTheme(initial);
  resize();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(resize);
  setTimeout(resize, 700);
  var s0 = sunState(Date.now()), v0 = toVec(s0.lat, s0.lon);
  sunU.value.set(v0[0], v0[1], v0[2]);
  tick();
  runIntro();
  requestAnimationFrame(frame);
})();
