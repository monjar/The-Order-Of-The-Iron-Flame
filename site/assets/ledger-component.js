// Generated from the design's Main.dc.html component logic. Do not edit by hand.
import { DCLogic } from "./dc.js";

export class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.KEY = "iron-flame-ledger-v1";
    this.MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    this.DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    this.DAILY = [
      { id: "contemplation", name: "The Contemplation", pillar: "III · Contemplation", deed: "Spend fifteen minutes meditating upon existence, creation and the nature of the world." },
      { id: "pursuit", name: "The Pursuit", pillar: "IV · Ascension", deed: "Undertake an activity directed towards learning a skill or acquiring knowledge." },
      { id: "scholarship", name: "The Scholarship", pillar: "IV · Ascension", deed: "Read at least ten pages of a book." },
      { id: "gratitude", name: "The Gratitude", pillar: "III · Contemplation", deed: "Identify three things worthy of appreciation." },
      { id: "sovereignty", name: "The Sovereignty", pillar: "II · Fortitude", deed: "Abstain from recreational social media during the first and last hour of the day." },
      { id: "abstinence", name: "The Abstinence", pillar: "II · Fortitude · Weekdays", deed: "Fast from 9 pm until 1 pm, subject to health, medication and adequate nourishment, including training needs.", weekdayOnly: true }
    ];
    this.WEEKLY = [
      { id: "unseen", name: "The Unseen Good", pillar: "I · Benevolence", deed: "Perform a good deed without seeking recognition." },
      { id: "remembrance", name: "The Remembrance", pillar: "I · Benevolence", deed: "Reach out to someone you care about." },
      { id: "trial", name: "The Trial", pillar: "II · Fortitude", deed: "Undertake something uncomfortable but worthwhile." },
      { id: "unfinished", name: "The Unfinished", pillar: "II · Fortitude", deed: "Complete a meaningful task that has been deliberately avoided." },
      { id: "chronicle", name: "The Chronicle", pillar: "III · Contemplation", deed: "Write an account of the week's deeds, experiences, thoughts and shortcomings." },
      { id: "communion", name: "The Communion", pillar: "III · Contemplation", deed: "Spend at least one hour in nature without digital distractions." },
      { id: "creation", name: "The Creation", pillar: "IV · Ascension", deed: "Create something rather than merely consume." }
    ];
    this.MONTHLY = [
      { id: "transmission", name: "The Transmission", pillar: "IV · Ascension", deed: "Teach another person something you know." },
      { id: "feast", name: "The Feast of the Flame", pillar: "Sacred Ritual · Monthly", deed: "Celebrate existence, friendship, food, art and achievement. A day dedicated to appreciating life rather than improving it." }
    ];
    this.STANDING = [
      { name: "The Gentle Heart", pillar: "I · Benevolence", deed: "Never intentionally break another's heart. If harm is unintentionally caused, apologise verbally and in writing, respecting the other person's boundaries." },
      { name: "The Mercy", pillar: "I · Benevolence", deed: "Never humiliate another, even when victorious." },
      { name: "The Stewardship", pillar: "I · Benevolence", deed: "Leave a place better than you found it." },
      { name: "The Patience", pillar: "II · Fortitude", deed: "Wait seven days before making a non-essential purchase." },
      { name: "The Temperance", pillar: "II · Fortitude", deed: "Resist excess in food and drink; consume no more than 14 units of alcohol per week." }
    ];
    this.PASSAGES = [
      { text: "Iron without flame becomes cold and rigid. Flame without iron becomes uncontrolled and destructive.", source: "The Founding Doctrine" },
      { text: "Goodness performed solely for recognition is an incomplete form of goodness.", source: "The First Pillar · Benevolence" },
      { text: "Discomfort shall not be mistaken for danger, nor suffering mistaken for virtue.", source: "The Second Pillar · Fortitude" },
      { text: "Existence shall not be taken for granted merely because it is familiar.", source: "The Third Pillar · Contemplation" },
      { text: "One must endeavour to leave this world with greater understanding than one entered it.", source: "The Fourth Pillar · Ascension" },
      { text: "He need not be divine. He need only be worth learning from.", source: "The Book of Embers" },
      { text: "The worth of iron is not determined by the absence of tarnish, nor the worth of a flame by how brightly it burns on a single night.", source: "Tarnishes and Fractures" },
      { text: "Rest is maintenance of the self, not abandonment of duty.", source: "The Law of Rest" },
      { text: "No number of Tarnishes shall prevent one's return to the Order.", source: "The Law of Return" },
      { text: "Pleasure, love, art and recreation are worthy parts of existence.", source: "The Law of Joy" },
      { text: "No doctrine is beyond examination, including the doctrines of the Order itself.", source: "The Law of Reason" },
      { text: "When I falter, I shall return. When I break, I shall reforge. When darkness descends, I shall tend the flame.", source: "The Oath of the Iron Flame" },
      { text: "I shall not mistake wealth for worth, nor cruelty for strength, nor exhaustion for discipline.", source: "The Oath of the Iron Flame" },
      { text: "The purpose of life is not merely to withstand existence, but to become a force for good within it.", source: "The Great Endeavour" },
      { text: "Discipline is the instrument. Knowledge is the guide. Compassion is the cause. Hope is the flame.", source: "The Great Endeavour" },
      { text: "To strengthen oneself without hardening one's heart; to endure without surrendering hope; and to leave the world better than one found it.", source: "The Founding Doctrine" }
    ];
    this.PRESETS = [
      { label: "Pint of beer · 4%", name: "Pint of beer", ml: 568, abv: 4 },
      { label: "Bottle of beer · 330 ml · 5%", name: "Bottle of beer", ml: 330, abv: 5 },
      { label: "Glass of wine · 175 ml · 12%", name: "Glass of wine", ml: 175, abv: 12 },
      { label: "Single spirit · 25 ml · 40%", name: "Single spirit", ml: 25, abv: 40 }
    ];
    this.state = {
      data: {}, storage: "pending", cursor: this.keyOf(new Date()),
      dName: "", dMl: "", dAbv: "", dUnits: "", dDate: "", dErr: "",
      pDesc: "", pCost: "", pDate: "", pEdit: "", pErr: ""
    };
  }

  pad(n) { return (n < 10 ? "0" : "") + n; }
  keyOf(d) { return d.getFullYear() + "-" + this.pad(d.getMonth() + 1) + "-" + this.pad(d.getDate()); }
  parse(k) { const p = String(k).split("-").map(Number); return new Date(p[0], (p[1] || 1) - 1, p[2] || 1); }
  monday(d) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
  shortDate(k) { const d = this.parse(k); return d.getDate() + " " + this.MONTHS[d.getMonth()].slice(0, 3); }
  num(v) { const n = parseFloat(v); return isFinite(n) ? n : 0; }
  money(n) { return "£" + n.toFixed(2); }
  uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  roman(n) {
    const t = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    let s = "";
    for (let i = 0; i < t.length; i++) { while (n >= t[i][0]) { s += t[i][1]; n -= t[i][0]; } }
    return s;
  }

  componentDidMount() {
    let data = {}, storage = "none";
    try {
      const ls = window.localStorage;
      const raw = ls.getItem(this.KEY);
      if (raw) { const p = JSON.parse(raw); if (p && typeof p === "object") data = p; }
      ls.setItem(this.KEY + "-probe", "1");
      ls.removeItem(this.KEY + "-probe");
      storage = "ok";
    } catch (e) { storage = "none"; }
    this.setState({ data: data, storage: storage });
  }

  mut(fn) {
    const d = JSON.parse(JSON.stringify(this.state.data || {}));
    fn(d);
    let storage = this.state.storage;
    try { window.localStorage.setItem(this.KEY, JSON.stringify(d)); storage = "ok"; } catch (e) { storage = "none"; }
    this.setState({ data: d, storage: storage });
  }
  rec(d, sec, key) { if (!d[sec]) d[sec] = {}; if (!d[sec][key]) d[sec][key] = {}; return d[sec][key]; }
  get(sec, key) { const d = this.state.data || {}; return (d[sec] && d[sec][key]) || {}; }
  field(sec, key, prop) { return (e) => { const v = e.target.value; this.mut((d) => { this.rec(d, sec, key)[prop] = v; }); }; }
  toggler(sec, key, prop) { return () => this.mut((d) => { const r = this.rec(d, sec, key); r[prop] = !r[prop]; }); }
  setter(name) { return (e) => { const o = {}; o[name] = e.target.value; this.setState(o); }; }
  shift(days) { const d = this.parse(this.state.cursor); d.setDate(d.getDate() + days); this.setState({ cursor: this.keyOf(d), dDate: "", pDate: this.state.pEdit ? this.state.pDate : "" }); }
  sealSvgLabel(name, done) { return (done ? "Unmark " : "Mark ") + name + (done ? " as not yet kept" : " as kept"); }

  renderVals() {
    const S = this.state;
    const cur = this.parse(S.cursor);
    const todayKey = this.keyOf(new Date());
    const wd = cur.getDay();
    const isWeekday = wd >= 1 && wd <= 5;
    const y = cur.getFullYear(), m = cur.getMonth();
    const dk = S.cursor;
    const day = this.get("days", dk);

    const daily = this.DAILY.map((o) => {
      const required = !o.weekdayOnly || isWeekday;
      const done = required && !!day[o.id];
      const excused = required && !!day["exc_" + o.id];
      const status = !required ? "Not required at the weekend" : excused ? "Excused by the Higher Laws — not a Tarnish" : done ? "Kept" : "Awaiting";
      return {
        id: o.id, name: o.name, pillar: o.pillar, deed: o.deed,
        required: required, notRequired: !required, done: done, excused: excused, status: status,
        pressed: done ? "true" : "false",
        sealLabel: this.sealSvgLabel(o.name, done),
        cls: (done ? "is-done" : "") + (excused ? " is-excused" : "") + (!required ? " is-rest" : ""),
        showNote: done, note: day["note_" + o.id] || "", noteId: "note-" + o.id,
        onNote: this.field("days", dk, "note_" + o.id),
        toggle: () => this.mut((d) => { const r = this.rec(d, "days", dk); r[o.id] = !r[o.id]; if (r[o.id]) r["exc_" + o.id] = false; }),
        toggleExcused: () => this.mut((d) => { const r = this.rec(d, "days", dk); r["exc_" + o.id] = !r["exc_" + o.id]; if (r["exc_" + o.id]) r[o.id] = false; }),
        excuseLabel: excused ? "Withdraw the excusal" : "Excused by a Higher Law"
      };
    });

    const kindled = !!day.kindling, vigil = !!day.vigil;
    const counted = daily.filter((o) => o.required && !o.excused);
    const totalN = counted.length + 2;
    const doneN = counted.filter((o) => o.done).length + (kindled ? 1 : 0) + (vigil ? 1 : 0);
    const pct = Math.round((doneN / totalN) * 100);
    const requiredToday = daily.filter((o) => o.required).map((o) => ({ name: o.name, mark: o.excused ? "Excused" : o.done ? "Kept" : "Awaiting" }));

    const passIdx = Math.floor(Date.UTC(y, m, cur.getDate()) / 86400000) % this.PASSAGES.length;
    const passage = this.PASSAGES[(passIdx + this.PASSAGES.length) % this.PASSAGES.length];

    const mon = this.monday(cur);
    const wk = this.keyOf(mon);
    const sun = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6);
    const weekLabel = mon.getDate() + " " + this.MONTHS[mon.getMonth()] + " " + mon.getFullYear() + " · to " + sun.getDate() + " " + this.MONTHS[sun.getMonth()];
    const w = this.get("weeks", wk);

    const weekly = this.WEEKLY.map((o) => {
      const done = !!w[o.id];
      return {
        name: o.name, pillar: o.pillar, deed: o.deed, done: done,
        pressed: done ? "true" : "false", sealLabel: this.sealSvgLabel(o.name, done),
        cls: done ? "is-done" : "", note: w["note_" + o.id] || "", noteId: "wnote-" + o.id,
        onNote: this.field("weeks", wk, "note_" + o.id),
        toggle: this.toggler("weeks", wk, o.id)
      };
    });
    const forgeArr = Array.isArray(w.forging) ? w.forging : [];
    const forging = [0, 1, 2, 3].map((i) => {
      const done = !!forgeArr[i];
      return {
        done: done, label: "Session " + this.roman(i + 1) + (done ? " · kept" : ""),
        pressed: done ? "true" : "false", cls: done ? "btn-solid" : "",
        toggle: () => this.mut((d) => { const r = this.rec(d, "weeks", wk); const a = Array.isArray(r.forging) ? r.forging.slice() : [false, false, false, false]; a[i] = !a[i]; r.forging = a; })
      };
    });
    const forgeDone = forging.filter((s) => s.done).length;
    const reforged = !!w.reforging;
    const weekFlames = weekly.map((o) => ({ lit: o.done, unlit: !o.done, label: o.name }))
      .concat(forging.map((s, i) => ({ lit: s.done, unlit: !s.done, label: "The Forging · Session " + this.roman(i + 1) })))
      .concat([{ lit: reforged, unlit: !reforged, label: "The Reforging" }]);
    const weekDone = weekFlames.filter((f) => f.lit).length;

    const drinks = (Array.isArray(w.drinks) ? w.drinks : []).slice().sort((a, b) => (a.date < b.date ? -1 : 1)).map((x) => ({
      name: x.name, unitsStr: Number(x.units).toFixed(1), dateStr: this.shortDate(x.date),
      detail: (x.ml ? " · " + x.ml + " ml" : "") + (x.abv ? " · " + x.abv + "% ABV" : ""),
      removeLabel: "Delete " + x.name + " on " + this.shortDate(x.date),
      remove: () => this.mut((d) => { const r = this.rec(d, "weeks", wk); r.drinks = (r.drinks || []).filter((z) => z.id !== x.id); })
    }));
    const units = (Array.isArray(w.drinks) ? w.drinks : []).reduce((s, x) => s + this.num(x.units), 0);
    const unitsOver = units > 14;
    const unitsMsg = unitsOver ? (units - 14).toFixed(1) + " units beyond the measure this week" : (14 - units).toFixed(1) + " units remain within the measure";
    const mlN = this.num(S.dMl), abvN = this.num(S.dAbv);
    const calc = mlN > 0 && abvN > 0 ? Math.round(mlN * abvN / 100) / 10 : 0;
    const dCalcMsg = calc > 0 ? (S.dUnits !== "" ? "Entered units take precedence over the calculated " + calc.toFixed(1) + "." : "Calculated: " + mlN + " ml × " + abvN + "% ÷ 1000 = " + calc.toFixed(1) + " units.") : "UK units = volume (ml) × ABV (%) ÷ 1000. Enter units directly, or a volume and ABV to calculate them.";

    const mk = y + "-" + this.pad(m + 1);
    const mo = this.get("months", mk);
    const monthly = this.MONTHLY.map((o) => {
      const done = !!mo[o.id];
      return {
        name: o.name, pillar: o.pillar, deed: o.deed, done: done,
        pressed: done ? "true" : "false", sealLabel: this.sealSvgLabel(o.name, done),
        cls: done ? "is-done" : "", note: mo["note_" + o.id] || "", noteId: "mnote-" + o.id,
        onNote: this.field("months", mk, "note_" + o.id),
        toggle: this.toggler("months", mk, o.id)
      };
    });
    const rawP = Array.isArray(mo.purchases) ? mo.purchases : [];
    const spent = Math.round(rawP.reduce((s, p) => s + this.num(p.cost), 0) * 100) / 100;
    const within = spent <= 30;
    const purchases = rawP.slice().sort((a, b) => (a.date < b.date ? -1 : 1)).map((p) => ({
      desc: p.desc, costStr: this.money(this.num(p.cost)), dateStr: this.shortDate(p.date),
      editLabel: "Edit " + p.desc, removeLabel: "Delete " + p.desc,
      edit: () => this.setState({ pDesc: p.desc, pCost: String(p.cost), pDate: p.date, pEdit: p.id, pErr: "" }),
      remove: () => {
        this.mut((d) => { const r = this.rec(d, "months", mk); r.purchases = (r.purchases || []).filter((z) => z.id !== p.id); });
        if (S.pEdit === p.id) this.setState({ pDesc: "", pCost: "", pDate: "", pEdit: "", pErr: "" });
      }
    }));
    const monthFlames = [
      { lit: !!mo.transmission, label: "The Transmission" },
      { lit: within, label: "The Detachment" },
      { lit: !!mo.feast, label: "The Feast of the Flame" }
    ].map((f) => ({ lit: f.lit, unlit: !f.lit, label: f.label }));

    const qn = Math.floor(m / 3) + 1;
    const qk = y + "-Q" + qn;
    const q = this.get("quarters", qk);
    const yk = String(y);
    const pg = this.get("years", yk);

    const storageMsg = S.storage === "ok" ? "Your Ledger is kept in this browser." : S.storage === "none" ? "This browser is not permitting storage here: entries will last only until the page is closed." : "";

    return {
      annoLine: "Anno " + this.roman(y),
      dateLong: this.DAYS[wd] + ", " + cur.getDate() + " " + this.MONTHS[m] + " " + y,
      notToday: S.cursor !== todayKey,
      prevDay: () => this.shift(-1),
      nextDay: () => this.shift(1),
      goToday: () => this.setState({ cursor: todayKey, dDate: "", pDate: S.pEdit ? S.pDate : "" }),
      storageMsg: storageMsg,
      passage: passage,
      passageFirst: passage.text.charAt(0),
      passageRest: passage.text.slice(1),
      groundCls: (this.props.ground ?? 'Black vellum') === 'Bright vellum' ? 'g-vellum' : '',
      pct: pct, doneN: doneN, totalN: totalN,
      kindleStatus: kindled ? "Kindled" : "Not yet kindled",
      vigilStatus: vigil ? "Kept" : "Awaiting evening",
      requiredToday: requiredToday,

      candleLit: kindled && !vigil,
      candleUnlit: !(kindled && !vigil),
      smokeOpacity: vigil ? "1" : "0",
      intention: day.intention || "",
      onIntention: this.field("days", dk, "intention"),
      kindlePressed: kindled ? "true" : "false",
      kindleBtn: kindled ? "The flame is kindled" : "Kindle the flame",
      kindleBtnCls: kindled ? "btn-solid" : "",
      toggleKindling: this.toggler("days", dk, "kindling"),
      vigilGood: day.vigilGood || "", onVigilGood: this.field("days", dk, "vigilGood"),
      vigilLesson: day.vigilLesson || "", onVigilLesson: this.field("days", dk, "vigilLesson"),
      vigilHope: day.vigilHope || "", onVigilHope: this.field("days", dk, "vigilHope"),
      vigilPressed: vigil ? "true" : "false",
      vigilBtn: vigil ? "The Vigil is kept" : "Keep the Vigil",
      vigilBtnCls: vigil ? "btn-solid" : "",
      toggleVigil: this.toggler("days", dk, "vigil"),

      daily: daily,

      weekLabel: weekLabel,
      weekly: weekly,
      weekFlames: weekFlames,
      weekDone: weekDone,
      weekFlamesLabel: weekDone + " of 12 weekly flames kindled",
      forging: forging,
      forgingStatus: forgeDone + " of 4 sessions undertaken this week",
      reforgeCls: reforged ? "is-done" : "",
      reforgePressed: reforged ? "true" : "false",
      reforgeBtn: reforged ? "The Reforging is complete" : "Mark the Reforging complete",
      reforgeBtnCls: reforged ? "btn-solid" : "",
      toggleReforging: this.toggler("weeks", wk, "reforging"),
      chronicleText: w.chronicleText || "", onChronicle: this.field("weeks", wk, "chronicleText"),
      reflDeeds: w.reflDeeds || "", onReflDeeds: this.field("weeks", wk, "reflDeeds"),
      reflLessons: w.reflLessons || "", onReflLessons: this.field("weeks", wk, "reflLessons"),
      reflHope: w.reflHope || "", onReflHope: this.field("weeks", wk, "reflHope"),

      monthLabel: this.MONTHS[m] + " " + y,
      monthly: monthly,
      monthFlames: monthFlames,
      monthFlamesLabel: monthFlames.filter((f) => f.lit).length + " of 3 monthly flames kindled",
      purchases: purchases,
      noPurchases: purchases.length === 0,
      spentNum: spent,
      spentStr: this.money(spent),
      remainingCap: within ? "Remaining allowance" : "Beyond the allowance by",
      remainingStr: within ? this.money(30 - spent) : this.money(spent - 30),
      spendPct: Math.min(100, Math.round((spent / 30) * 100)),
      spendMeterCls: within ? "" : "meter-over",
      pDesc: S.pDesc, pCost: S.pCost, pDateVal: S.pDate || S.cursor,
      setPDesc: this.setter("pDesc"), setPCost: this.setter("pCost"), setPDate: this.setter("pDate"),
      pEditing: !!S.pEdit,
      pFormTitle: S.pEdit ? "Amend the purchase" : "Record a purchase",
      pSaveBtn: S.pEdit ? "Save changes" : "Record",
      pHasErr: !!S.pErr, pErr: S.pErr,
      cancelPurchase: () => this.setState({ pDesc: "", pCost: "", pDate: "", pEdit: "", pErr: "" }),
      savePurchase: () => {
        const desc = String(S.pDesc).trim();
        const cost = Math.round(this.num(S.pCost) * 100) / 100;
        const date = S.pDate || S.cursor;
        if (!desc) { this.setState({ pErr: "Describe the purchase." }); return; }
        if (!(cost > 0)) { this.setState({ pErr: "Enter a cost greater than £0." }); return; }
        const editId = S.pEdit;
        this.mut((d) => {
          if (editId && d.months) Object.keys(d.months).forEach((k) => { const r = d.months[k]; if (Array.isArray(r.purchases)) r.purchases = r.purchases.filter((z) => z.id !== editId); });
          const r = this.rec(d, "months", date.slice(0, 7));
          if (!Array.isArray(r.purchases)) r.purchases = [];
          r.purchases.push({ id: editId || this.uid(), desc: desc, cost: cost, date: date });
        });
        this.setState({ pDesc: "", pCost: "", pDate: "", pEdit: "", pErr: "" });
      },

      quarterLabel: "Quarter " + this.roman(qn) + " · " + y,
      masteryCls: q.done ? "is-done" : "",
      mSkill: q.skill || "", onMSkill: this.field("quarters", qk, "skill"),
      mObjectives: q.objectives || "", onMObjectives: this.field("quarters", qk, "objectives"),
      mProgress: q.progress || "", onMProgress: this.field("quarters", qk, "progress"),
      mPressed: q.done ? "true" : "false",
      mBtn: q.done ? "Mastery attained this quarter" : "Mark the quarter's Mastery complete",
      mBtnCls: q.done ? "btn-solid" : "",
      toggleMastery: this.toggler("quarters", qk, "done"),
      yearLabel: "Anno " + this.roman(y),
      pilgrimCls: pg.done ? "is-done" : "",
      pgName: pg.name || "", onPgName: this.field("years", yk, "name"),
      pgWhen: pg.when || "", onPgWhen: this.field("years", yk, "when"),
      pgDetails: pg.details || "", onPgDetails: this.field("years", yk, "details"),
      pgReturn: pg.returned || "", onPgReturn: this.field("years", yk, "returned"),
      pgPressed: pg.done ? "true" : "false",
      pgBtn: pg.done ? "The Pilgrimage is complete" : "Mark the Pilgrimage complete",
      pgBtnCls: pg.done ? "btn-solid" : "",
      togglePilgrimage: this.toggler("years", yk, "done"),

      unitsNum: Math.round(units * 10) / 10,
      unitsStr: units.toFixed(1),
      unitsMsg: unitsMsg,
      unitsPct: Math.min(100, Math.round((units / 14) * 100)),
      unitsMeterCls: unitsOver ? "meter-over" : "",
      drinks: drinks,
      noDrinks: drinks.length === 0,
      presets: this.PRESETS.map((p) => ({ label: p.label, apply: () => this.setState({ dName: p.name, dMl: String(p.ml), dAbv: String(p.abv), dUnits: "", dErr: "" }) })),
      dName: S.dName, dMl: S.dMl, dAbv: S.dAbv, dUnits: S.dUnits, dDateVal: S.dDate || S.cursor,
      dUnitsPh: calc > 0 ? calc.toFixed(1) : "",
      setDName: this.setter("dName"), setDMl: this.setter("dMl"), setDAbv: this.setter("dAbv"), setDUnits: this.setter("dUnits"), setDDate: this.setter("dDate"),
      dCalcMsg: dCalcMsg,
      dHasErr: !!S.dErr, dErr: S.dErr,
      addDrink: () => {
        const name = String(S.dName).trim();
        const u = Math.round((S.dUnits !== "" ? this.num(S.dUnits) : (mlN * abvN) / 1000) * 10) / 10;
        if (!name) { this.setState({ dErr: "Name the drink." }); return; }
        if (!(u > 0)) { this.setState({ dErr: "Enter units, or a volume and ABV to calculate them." }); return; }
        const date = S.dDate || S.cursor;
        const wkk = this.keyOf(this.monday(this.parse(date)));
        this.mut((d) => { const r = this.rec(d, "weeks", wkk); if (!Array.isArray(r.drinks)) r.drinks = []; r.drinks.push({ id: this.uid(), name: name, ml: mlN || 0, abv: abvN || 0, units: u, date: date }); });
        this.setState({ dName: "", dMl: "", dAbv: "", dUnits: "", dErr: "" });
      },

      standing: this.STANDING
    };
  }
}
