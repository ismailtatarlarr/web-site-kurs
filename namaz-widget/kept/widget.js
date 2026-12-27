// Namaz vakitleri: cihazda hesaplanır (Diyanet açıları: İmsak 18°, Yatsı 17°, Asr standart). Hava: Open-Meteo. Kıble: büyük daire yönü.
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    round: (icon, label, action, args, o) => Button({ action, args, hidden: o?.hidden }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o, hidden: undefined })),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };

// Tarih: takvim günü sayısı (1970'ten beri)
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => { const p = {}; for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(when))) p[type] = +value; return dayAt(p.year, p.month, p.day); };

// Vakit hesabı. Gün: yerel takvim günü. Saatler UTC mutlak zamandır.
const rad = Math.PI / 180, sin = d => Math.sin(d * rad), cos = d => Math.cos(d * rad), tan = d => Math.tan(d * rad);
const NAMES = ["İmsak", "Güneş", "Öğle", "İkindi", "Akşam", "Yatsı"];
const prayers = (day, lat, lon) => {
  const D = day + 2440587.5 + 0.5 - lon / 360 - 2451545, g = 357.529 + 0.98560028 * D, q = 280.459 + 0.98564736 * D, L = q + 1.915 * sin(g) + 0.02 * sin(2 * g), e = 23.439 - 0.00000036 * D;
  const ra = (((Math.atan2(cos(e) * sin(L), cos(L)) / rad) / 15) % 24 + 24) % 24, eqt = ((q / 15 - ra + 36) % 24) - 12, decl = Math.asin(sin(e) * sin(L)) / rad;
  const noon = 12 - lon / 15 - eqt, ang = c => Math.acos(c) / rad / 15, part = a => ang((-sin(a) - sin(lat) * sin(decl)) / (cos(lat) * cos(decl)));
  const A = Math.atan(1 / (1 + tan(Math.abs(lat - decl)))) / rad, asr = ang((sin(A) - sin(lat) * sin(decl)) / (cos(lat) * cos(decl)));
  // Diyanet tarzı ihtiyat dakikaları (İstanbul tablosuna göre): Güneş -7, Öğle +5, İkindi +4, Akşam +7. Her konumda aynı uygulanır.
  return [noon - part(18), noon - part(0.833) - 7 / 60, noon + 5 / 60, noon + asr + 4 / 60, noon + part(0.833) + 7 / 60, noon + part(17)].map(h => day * DAY + h * 3600000);
};
const qibla = (lat, lon) => { const p1 = lat * rad, p2 = 21.4225 * rad, dl = (39.8262 - lon) * rad; return (Math.atan2(Math.sin(dl) * Math.cos(p2), Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl)) / rad + 360) % 360; };
const COMPASS = ["K", "KD", "D", "GD", "G", "GB", "B", "KB"];
const plan = ctx => {
  const L = ctx.state.loc; if (!L) return null;
  const d = dayOf(ctx.now, ctx.timeZone), row = day => prayers(day, L.lat, L.lon).map((at, i) => ({ name: NAMES[i], at })), today = row(d), tomorrow = row(d + 1);
  const next = today.concat(tomorrow).find(p => p.at > ctx.now); if (!next) return null;
  return { today, tomorrow, next, label: next.at >= tomorrow[0].at ? "Yarın " + next.name : next.name, bearing: qibla(L.lat, L.lon) };
};
const ACC = { light: "#1E7B4F", dark: "#4FC38A" }, TRACK = { light: "#1A1A1A26", dark: "#EFEFEF2E" };
const deg = (v, ctx) => Math.round(v) + "°" + (ctx.units.temperature === "fahrenheit" ? "F" : "C");
const word = c => (c === 0 ? "Açık" : c === 1 ? "Çoğunlukla açık" : c === 2 ? "Parçalı bulutlu" : c === 3 ? "Kapalı" : c <= 48 ? "Sisli" : c <= 57 ? "Çisenti" : c <= 67 ? "Yağmurlu" : c <= 77 ? "Karlı" : c <= 82 ? "Sağanak" : c <= 86 ? "Kar yağışlı" : "Gök gürültülü");
const wxIcon = (c, day) => (c === 0 ? (day ? "sun" : "moon") : c <= 2 ? (day ? "cloud-sun" : "cloud-moon") : c === 3 ? "cloud" : c <= 48 ? "cloud-fog" : c >= 95 ? "cloud-lightning" : (c >= 71 && c <= 77) || c === 85 || c === 86 ? "cloud-snow" : "cloud-rain");

widget = {
  layout: 2,
  initialState: { loc: null, wx: null, place: "" },
  refreshMinutes: 30,
  async load(ctx) {
    let here;
    try { here = await location.current({ maxAge: 600, place: true }); } catch (e) { if (!ctx.state.loc) throw e; ctx.state.loc = null; ctx.state.wx = null; ctx.state.place = ""; return; }
    ctx.state.loc = { lat: +here.latitude.toFixed(2), lon: +here.longitude.toFixed(2) };
    ctx.state.place = here.place?.city ?? here.place?.name ?? "";
    const r = await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + ctx.state.loc.lat + "&longitude=" + ctx.state.loc.lon
      + "&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto&temperature_unit=" + ctx.units.temperature);
    if (!r.ok) throw new Error("HTTP " + r.status + " for hava: " + (await r.text()).slice(0, 200));
    const d = await r.json();
    ctx.state.wx = { temp: d.current.temperature_2m, code: d.current.weather_code, day: d.current.is_day === 1, hi: d.daily?.temperature_2m_max?.[0], lo: d.daily?.temperature_2m_min?.[0] };
  },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  leftOut: { small: ["refresh"], medium: ["refresh"] },
  timeline(ctx) { const p = plan(ctx); if (!p) return []; return p.today.concat(p.tomorrow).filter(x => x.at > ctx.now).slice(0, 8).flatMap(x => [{ at: x.at - 1200000, state: {} }, { at: x.at, state: {} }]).filter(e => e.at > ctx.now); },
  relevantNow(ctx) { const p = plan(ctx); return !!p && p.next.at - ctx.now < 1200000; },
  render(ctx) {
    const f = ctx.family, W = ctx.width, H = ctx.height, p = plan(ctx), wx = ctx.state.wx, S = system({ accent: ACC, muted: undefined }), { t, second, round, ink, gray } = S, LEFT = { maxWidth: "infinity", frameAlign: "leading" }, digits = { monospacedDigit: true };
    const muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" }, fmt = new Intl.DateTimeFormat(ctx.locale, { hour: ctx.units.hours === 12 ? "numeric" : "2-digit", minute: "2-digit", hourCycle: ctx.units.hours === 12 ? "h12" : "h23", timeZone: ctx.timeZone }), clock = ms => fmt.format(new Date(ms));
    if (!p) return VStack({ align: "leading", spacing: 6, ...S.root }, Icon("map-pin", { font: 28, style: "duotone", color: ACC, fill: TRACK }), t(ctx.loadError ? "Konum yok" : "Konum bekleniyor", 15, "semibold", { lineLimit: 2, ...LEFT }), second("Vakitler konumdan hesaplanır", 13, { lineLimit: 3 }), Spacer());
    const b = p.bearing, bTxt = Math.round(b) + "° " + COMPASS[Math.round(b / 45) % 8];
    const wxLine = (font, withPlace) => HStack({ spacing: 4, ...LEFT }, Icon(wx ? wxIcon(wx.code, wx.day) : "cloud-slash", { font: 17, color: gray, label: "Hava durumu" }), t(wx ? deg(wx.temp, ctx) : "—", font, "semibold", { ...digits }), withPlace && ctx.state.place ? t(ctx.state.place, font, "regular", { color: gray, privacy: true, minScale: 0.8 }) : null);
    const qLine = font => HStack({ spacing: 4, ...LEFT }, t("Kıble " + bTxt, font, "regular", { color: gray, minScale: 0.8 }), Icon("arrow-up", { font: 17, weight: "bold", color: ACC, rotation: b, label: "Kıble yönü" }));
    const count = (font, o = {}) => Text({ date: p.next.at, style: "timer", font, weight: "regular", color: gray, monospacedDigit: true, lineLimit: 1, ...LEFT, ...o });
    const tf = ctx.units.hours === 12 ? 28 : 34;
    const heroBlock = (timeFont, kids) => VStack({ align: "leading", spacing: 2, ...LEFT }, t(p.label, 15, "semibold", { color: ACC, ...LEFT }), t(clock(p.next.at), timeFont, "bold", { minScale: 0.7, accentable: true, ...LEFT }), count(15), kids);
    const dial = d => ZStack({ width: d, height: d, label: "Kıble yönü" },
      Circle({ stroke: TRACK, lineWidth: d > 60 ? 4 : 3, width: d, height: d }), Circle({ fill: ACC, width: d > 60 ? 12 : 8, height: d > 60 ? 12 : 8, offset: { x: Math.sin(b * rad) * d / 2, y: -Math.cos(b * rad) * d / 2 } }),
      Icon("arrow-up", { font: d >= 80 ? d * 0.36 : d >= 64 ? 28 : 17, weight: "bold", color: ink, rotation: b }), d >= 80 ? t("K", 13, "semibold", { color: gray, offset: { y: -(d / 2 - 15) } }) : null);
    const mark = (x, isNext) => (isNext ? Circle({ fill: ACC, width: 8, height: 8 }) : x.at < ctx.now ? Icon("check", { font: 13, color: muted }) : Circle({ width: 8, height: 8, hidden: true }));
    const prow = (x, h, font) => { const nx = x.at === p.next.at, c = nx ? ACC : x.at < ctx.now ? muted : ink; return HStack({ spacing: 8, height: h, maxWidth: "infinity" }, t(x.name, font, nx ? "bold" : "regular", { color: c, ...LEFT }), t(clock(x.at), font, nx ? "bold" : "regular", { color: c, ...digits }), ZStack({ width: 14 }, mark(x, nx))); };
    const list = (h, header, id = "today") => List({ id, spacing: 0 }, Header({ height: 32 }, t("Bugün", 17, "semibold", LEFT), header), p.today.map(x => prow(x, h, 15)));
    const refresh = round("arrow-clockwise", "Yenile", "refresh", {}, { frameAlign: "trailing" });
    if (f === "small") return VStack({ align: "leading", spacing: 2, ...S.root }, t(p.label, 15, "semibold", { color: ACC, ...LEFT }), t(clock(p.next.at), tf, "bold", { minScale: 0.7, accentable: true, ...LEFT }), count(15), Spacer({ minLength: 0 }),
      HStack({ spacing: 4, ...LEFT }, t(Math.round(b) + "°", 13, "regular", { color: gray, ...digits }), Icon("arrow-up", { font: 17, weight: "bold", color: ACC, rotation: b, label: "Kıble yönü" }), Spacer({ minLength: 0 }), t(wx ? deg(wx.temp, ctx) : "—", 13, "regular", { color: gray, ...digits }), Icon(wx ? wxIcon(wx.code, wx.day) : "cloud-slash", { font: 17, color: gray, label: "Hava durumu" })));
    const cell = x => { const nx = x.at === p.next.at, c = nx ? ACC : x.at < ctx.now ? muted : ink; return VStack({ align: "leading", spacing: 5, maxWidth: "infinity", frameAlign: "leading" }, t(x.name, 13, nx ? "bold" : "regular", { color: nx ? ACC : x.at < ctx.now ? muted : gray, ...LEFT }), t(clock(x.at), 13, nx ? "bold" : "semibold", { color: c, minScale: 0.8, ...LEFT })); };
    if (f === "medium") return HStack({ align: "top", spacing: 12, ...S.root }, VStack({ align: "leading", spacing: 2, width: 150 }, t(p.label, 15, "semibold", { color: ACC, ...LEFT }), t(clock(p.next.at), tf, "bold", { minScale: 0.7, accentable: true, ...LEFT }), Spacer({ minLength: 0 }),
        HStack({ spacing: 8, ...LEFT }, dial(64), VStack({ align: "leading", spacing: 4, ...LEFT }, count(13, { minScale: 0.8 }), wxLine(13, false)))),
      Grid({ hSpacing: 8, vSpacing: 4, maxWidth: "infinity" }, [0, 2, 4].map(i => GridRow(cell(p.today[i]), cell(p.today[i + 1])))));
    const topH = f === "extraWide" ? 136 : 104, hero = HStack({ align: "top", spacing: 12, height: topH, ...LEFT }, VStack({ align: "leading", spacing: 2, ...LEFT }, heroBlock(tf, null), Spacer({ minLength: 0 }), wxLine(15, true)), VStack({ spacing: 4 }, dial(f === "extraWide" ? 110 : 80), t(bTxt, 13, "regular", { color: gray })));
    const tomorrow = rowH => VStack({ align: "leading", spacing: 0, ...LEFT }, t("Yarın", 17, "semibold", { height: 32, ...LEFT }), Grid({ hSpacing: 24, vSpacing: 0, maxWidth: "infinity" }, [0, 1, 2].map(i => GridRow([i, i + 3].map(k => HStack({ spacing: 8, height: rowH, maxWidth: "infinity" }, t(p.tomorrow[k].name, 15, "regular", { color: gray, minScale: 0.8, ...LEFT }), t(clock(p.tomorrow[k].at), 15, "semibold", { fixedSize: true })))))));
    if (f === "large") { const h = Math.floor((H - 40 - topH - 12 - 32) / 6); return VStack({ align: "leading", spacing: 12, ...S.root }, hero, list(h, refresh)); }
    if (f === "extraLarge") return VStack({ align: "leading", spacing: 12, ...S.root }, hero, list(Math.floor((H - 40 - topH - 24 - 140 - 32) / 6), refresh), tomorrow(36));
    const h2 = Math.floor((H - 40 - 32) / 6);   // extraWide: iki eşit sütun
    return HStack({ align: "top", spacing: 32, ...S.root }, VStack({ align: "leading", spacing: 12, width: 335 }, hero, tomorrow(36)), VStack({ width: 335 }, list(h2, refresh)));
  },
  lockScreen: {
    circular: ctx => { const p = plan(ctx); return VStack({ spacing: 0 }, Text(p ? p.next.name : "Vakit", { font: 13, lineLimit: 1, minScale: 0.6 }), Text(p ? new Intl.DateTimeFormat(ctx.locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: ctx.timeZone }).format(new Date(p.next.at)) : "--:--", { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6, monospacedDigit: true })); },
    rectangular: ctx => { const p = plan(ctx), wx = ctx.state.wx; return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text(p ? p.label + " " + new Intl.DateTimeFormat(ctx.locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: ctx.timeZone }).format(new Date(p.next.at)) : "Namaz vakti", { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 }),
      p ? Text({ date: p.next.at, style: "timer", font: 15, lineLimit: 1, monospacedDigit: true }) : Text("Konum bekleniyor", { font: 15, lineLimit: 1 }),
      Text(p ? "Kıble " + Math.round(p.bearing) + "°" + (wx ? " · " + deg(wx.temp, ctx) : "") : "", { font: 15, lineLimit: 1, minScale: 0.6 })); },
    inline: ctx => { const p = plan(ctx); return Text(p ? p.next.name + " " + new Intl.DateTimeFormat(ctx.locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: ctx.timeZone }).format(new Date(p.next.at)) : "Namaz vakti", { lineLimit: 1, minScale: 0.6 }); },
  },
  extraWide: ctx => widget.render(ctx),
};
