var $ = function (id) { return document.getElementById(id); };
function el(tag, cls, text) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

// ---------- Иконки (линейные, нарисованы для Тараса) ----------
var P = {
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.7a3.5 3.5 0 0 1 0 6.6M18 14.6c2 .8 3.5 2.4 3.5 5.4"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  sliders: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  more: '<circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.5 2.4 2.2 4 2.2s3-.7 4-2.2"/><path d="M9 9.5h.01M15 9.5h.01"/>',
  clip: '<path d="M20 11.5l-8 8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.5 17a1.7 1.7 0 0 1-2.4-2.4L14.5 7"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
  send: '<path d="M21 3L10 14M21 3l-7 18-4-8-8-4z"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="15.5" cy="10" r="1"/>',
  star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9L3.5 9.7l5.9-.8z"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  chev: '<path d="M9 5l7 7-7 7"/>'
};
function ic(n, s) {
  s = s || 24;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + P[n] + '</svg>';
}
Array.prototype.forEach.call(document.querySelectorAll("[data-ic]"), function (n) {
  n.innerHTML = ic(n.getAttribute("data-ic"), n.getAttribute("data-s") || 24);
});
$("h-back").innerHTML = ic("back", 24);

// ---------- Данные ----------
var KEY = "taras-data-v3";
var EMOJI = ["😀","😁","😂","🤣","😊","😍","😘","😎","🤔","😅","😭","😡","👍","👎","👏","🙏","💪","🔥","🎉","🎁","🌹","🌙","⭐","🍕","☕","🎵","📷","🚀","😴","🤝","👀","🙌","😉","🥳","😢","🤗","😇","🙄","💯","🤯","😱","🥰","😋","🤪","😬","🙈","🐱","🐶","💙","💛"];
var QUICK = ["🔥","👍","😂","🎉","😎","💙"];
var AVCOLORS = ["#6d4fd6","#2b6fe0","#1f9d78","#e0701f","#d6456f","#2f9fb8"];
var TYPES = { personal: "Личный", group: "Группа", channel: "Канал" };
var SECTIONS = [
  { k: "notif", t: "Уведомления", i: "bell" },
  { k: "priv", t: "Приватность", i: "lock" },
  { k: "msg", t: "Сообщения", i: "chat" },
  { k: "look", t: "Оформление", i: "palette" },
  { k: "fav", t: "Избранное", i: "star", go: true },
  { k: "folders", t: "Папки", i: "folder", soon: true },
  { k: "lang", t: "Язык", i: "globe", soon: true, val: "Русский" },
  { k: "about", t: "О приложении", i: "info" }
];

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

function defaults() {
  return {
    chats: [{ id: "fav", name: "Избранное", type: "personal", messages: [] }],
    contacts: [],
    s: {
      name: "", about: "", theme: "dark", size: "m", color: "#6d4fd6",
      notif: { sound: true, vibro: true, preview: true },
      priv: { calls: "all", invite: "all" }
    }
  };
}

function fill(t, d) {
  for (var k in d) {
    if (t[k] === undefined) t[k] = d[k];
    else if (d[k] && typeof d[k] === "object" && !Array.isArray(d[k]) && t[k] && typeof t[k] === "object") fill(t[k], d[k]);
  }
}

function load() {
  var d = null, def = defaults();
  try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) { d = null; }
  if (!d || !d.chats || !d.chats.length) return def;
  d.contacts = d.contacts || [];
  d.s = d.s || {};
  fill(d.s, def.s);
  d.chats.forEach(function (c) { c.messages = c.messages || []; c.type = TYPES[c.type] ? c.type : "personal"; });
  return d;
}

var data = load(), tab = "chats", cur = null, sub = null, q = "", searchOn = false, filt = "all", openMsg = null, tt = null;

function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }
function chatById(id) { return data.chats.filter(function (c) { return c.id === id; })[0]; }

function fmtTime(t) { return new Date(t).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }); }
function fmtShort(t) {
  var d = new Date(t), n = new Date();
  if (d.toDateString() === n.toDateString()) return fmtTime(t);
  return ("0" + d.getDate()).slice(-2) + "." + ("0" + (d.getMonth() + 1)).slice(-2);
}
function avColor(name) {
  var h = 0;
  for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return AVCOLORS[h % AVCOLORS.length];
}
function initial(name) { return (name.trim().charAt(0) || "?").toUpperCase(); }
function mkAv(name, cls) {
  var a = el("div", "av" + (cls ? " " + cls : ""), initial(name));
  a.style.background = avColor(name);
  return a;
}
function lastTime(c) { var l = c.messages[c.messages.length - 1]; return l ? l.time : 0; }

function toast(msg) {
  var t = $("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(tt);
  tt = setTimeout(function () { t.hidden = true; }, 2200);
}

function applySettings() {
  var s = data.s;
  var dark = s.theme === "dark" || (s.theme === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  var root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.style.setProperty("--mine", s.color);
  root.style.setProperty("--fs", { s: "14px", m: "16px", l: "19px" }[s.size] || "16px");
}

// ---------- Шапка и модальное окно ----------
function setHeader(cfg) {
  var back = $("h-back");
  back.hidden = !cfg.back;
  back.onclick = cfg.back || null;
  var av = $("h-av");
  av.hidden = !cfg.av;
  if (cfg.av) {
    av.textContent = initial(cfg.av);
    av.style.background = avColor(cfg.av);
  }
  $("h-title").textContent = cfg.title || "";
  $("h-sub").textContent = cfg.sub || "";
  var act = $("h-act");
  act.innerHTML = "";
  (cfg.acts || []).forEach(function (a) {
    var b = el("button", "ib");
    b.innerHTML = ic(a[0], 24);
    b.setAttribute("aria-label", a[2] || "");
    b.onclick = a[1];
    act.appendChild(b);
  });
}

function openModal(title, nodes, subtitle) {
  var box = $("mbox");
  box.innerHTML = "";
  if (title) box.appendChild(el("div", "mt", title));
  if (subtitle) box.appendChild(el("div", "ms", subtitle));
  nodes.forEach(function (n) { box.appendChild(n); });
  $("modal").hidden = false;
}
function closeModal() { $("modal").hidden = true; }
$("modal").onclick = function (e) { if (e.target === this) closeModal(); };

function menuItem(label, fn, danger, confirm) {
  var b = el("button", "mi" + (danger ? " red" : ""), label);
  var armed = false;
  b.onclick = function () {
    if (confirm && !armed) { armed = true; b.textContent = "Нажмите ещё раз"; return; }
    fn();
  };
  return b;
}

function textInput(ph, max, val, type) {
  var i = el("input", "tin");
  i.type = type || "text";
  i.placeholder = ph;
  i.maxLength = max;
  i.autocomplete = "off";
  i.value = val || "";
  return i;
}

// ---------- Чаты ----------
function renderChips() {
  var box = $("chips");
  box.innerHTML = "";
  [["all", "Все"], ["personal", "Личные"], ["group", "Группы"], ["channel", "Каналы"]].forEach(function (f) {
    var b = el("button", "fc" + (filt === f[0] ? " on" : ""), f[1]);
    b.onclick = function () { filt = f[0]; renderChips(); renderChats(); };
    box.appendChild(b);
  });
}

function renderChats() {
  var box = $("chat-list");
  box.innerHTML = "";
  var ql = q.trim().toLowerCase();
  var list = data.chats.filter(function (c) {
    return (filt === "all" || c.type === filt) && (!ql || c.name.toLowerCase().indexOf(ql) > -1);
  }).sort(function (a, b) {
    if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
    return lastTime(b) - lastTime(a);
  });
  if (!list.length) {
    box.appendChild(el("div", "hint", (ql || filt !== "all") ? "Ничего не найдено" : "Чатов пока нет. Нажмите «+», чтобы создать."));
    return;
  }
  list.forEach(function (c) {
    var b = el("button", "item");
    var mid = el("div", "mid");
    var nm = (c.pinned ? "📌 " : "") + c.name + (c.muted ? " 🔕" : "");
    mid.appendChild(el("div", "name", nm));
    var last = c.messages[c.messages.length - 1];
    mid.appendChild(el("div", "prev", last ? "Вы: " + last.text : "Нет сообщений"));
    b.appendChild(mkAv(c.name));
    b.appendChild(mid);
    if (last) b.appendChild(el("div", "when", fmtShort(last.time)));
    b.onclick = function () { cur = c.id; show(); };
    box.appendChild(b);
  });
}

function newChat() {
  var inp = textInput("Название", 30);
  var type = "personal";
  var seg = el("div", "seg");
  Object.keys(TYPES).forEach(function (k) {
    var b = el("button", k === type ? "on" : "", TYPES[k]);
    b.type = "button";
    b.onclick = function () {
      type = k;
      Array.prototype.forEach.call(seg.children, function (x) { x.classList.remove("on"); });
      b.classList.add("on");
    };
    seg.appendChild(b);
  });
  var ok = el("button", "btn", "Создать");
  ok.onclick = function () {
    var v = inp.value.trim().slice(0, 30);
    if (!v) { toast("Введите название"); return; }
    var c = { id: uid(), name: v, type: type, messages: [] };
    data.chats.unshift(c);
    save();
    closeModal();
    cur = c.id;
    show();
  };
  openModal("Новый чат", [inp, seg, ok]);
}

function chatMenu() {
  var c = chatById(cur);
  if (!c) return;
  var items = [];
  items.push(menuItem(c.pinned ? "Открепить" : "Закрепить", function () {
    c.pinned = !c.pinned; save(); closeModal(); toast(c.pinned ? "Чат закреплён" : "Чат откреплён");
  }));
  items.push(menuItem(c.muted ? "Включить звук" : "Без звука", function () {
    c.muted = !c.muted; save(); closeModal(); toast(c.muted ? "Звук выключен" : "Звук включён");
  }));
  items.push(menuItem("Очистить историю", function () {
    c.messages = []; save(); closeModal(); show();
  }, true, true));
  if (c.id !== "fav") {
    items.push(menuItem("Удалить чат", function () {
      data.chats = data.chats.filter(function (x) { return x.id !== c.id; });
      cur = null; save(); closeModal(); show();
    }, true, true));
  }
  openModal(c.name, items);
}

function toggleReaction(i, em) {
  var c = chatById(cur), m = c.messages[i];
  m.r = m.r || [];
  var k = m.r.indexOf(em);
  if (k > -1) m.r.splice(k, 1); else m.r.push(em);
  save();
  openMsg = null;
  renderChat(false);
}

function renderChat(toBottom) {
  var box = $("messages"), c = chatById(cur);
  var st = box.scrollTop;
  box.innerHTML = "";
  if (!c || !c.messages.length) {
    box.appendChild(el("div", "empty", "Пока пусто. Напишите первое сообщение."));
    return;
  }
  c.messages.forEach(function (m, i) {
    var row = el("div", "row");
    var b = el("div", "msg");
    b.appendChild(el("div", "", m.text));
    b.appendChild(el("div", "time", fmtTime(m.time)));
    b.onclick = function () { openMsg = (openMsg === i) ? null : i; renderChat(false); };
    row.appendChild(b);
    if (m.r && m.r.length) {
      var chips = el("div", "chips");
      m.r.forEach(function (em) {
        var ch = el("button", "chip", em + " 1");
        ch.onclick = function () { toggleReaction(i, em); };
        chips.appendChild(ch);
      });
      row.appendChild(chips);
    }
    if (openMsg === i) {
      var bar = el("div", "rbar");
      QUICK.forEach(function (em) {
        var rb = el("button", "", em);
        rb.onclick = function () { toggleReaction(i, em); };
        bar.appendChild(rb);
      });
      var rd = el("button", "rdel", "Удалить");
      rd.onclick = function () {
        c.messages.splice(i, 1);
        save();
        openMsg = null;
        renderChat(false);
      };
      bar.appendChild(rd);
      row.appendChild(bar);
    }
    box.appendChild(row);
  });
  box.scrollTop = (toBottom === false) ? st : box.scrollHeight;
}

function syncAct() {
  var has = $("input").value.trim().length > 0;
  $("act").innerHTML = ic(has ? "send" : "mic", 22);
  $("act").classList.toggle("go", has);
}
// ---------- Контакты ----------
function renderContacts() {
  var box = $("contact-list");
  box.innerHTML = "";
  var ql = q.trim().toLowerCase();
  var list = data.contacts.filter(function (c) {
    return !ql || c.name.toLowerCase().indexOf(ql) > -1 || (c.phone || "").indexOf(ql) > -1;
  }).sort(function (a, b) { return a.name.localeCompare(b.name, "ru"); });
  if (!list.length) {
    box.appendChild(el("div", "hint", ql ? "Ничего не найдено" : "Контактов пока нет. Нажмите «+», чтобы добавить."));
    return;
  }
  list.forEach(function (ct) {
    var b = el("button", "item");
    var mid = el("div", "mid");
    mid.appendChild(el("div", "name", ct.name));
    if (ct.phone) mid.appendChild(el("div", "prev", ct.phone));
    b.appendChild(mkAv(ct.name));
    b.appendChild(mid);
    b.onclick = function () { contactCard(ct); };
    box.appendChild(b);
  });
}

function contactCard(ct) {
  var w = menuItem("Написать", function () { closeModal(); openChatWith(ct); });
  var d = menuItem("Удалить контакт", function () {
    data.contacts = data.contacts.filter(function (x) { return x.id !== ct.id; });
    save(); closeModal(); show();
  }, true, true);
  openModal(ct.name, [w, d], ct.phone || "");
}

function openChatWith(ct) {
  var c = data.chats.filter(function (x) { return x.contactId === ct.id; })[0];
  if (!c) {
    c = { id: uid(), name: ct.name, type: "personal", contactId: ct.id, messages: [] };
    data.chats.unshift(c);
    save();
  }
  tab = "chats"; cur = c.id; q = ""; searchOn = false;
  show();
}

function addContact() {
  var n = textInput("Имя", 30);
  var p = textInput("Телефон (необязательно)", 20, "", "tel");
  var ok = el("button", "btn", "Добавить");
  ok.onclick = function () {
    var name = n.value.trim().slice(0, 30);
    if (!name) { toast("Введите имя"); return; }
    data.contacts.push({ id: uid(), name: name, phone: p.value.trim().slice(0, 20) });
    save();
    closeModal();
    show();
  };
  openModal("Новый контакт", [n, p, ok]);
}

// ---------- Настройки ----------
function editProfile() {
  var n = textInput("Имя", 20, data.s.name);
  var a = textInput("О себе", 60, data.s.about);
  var ok = el("button", "btn", "Сохранить");
  ok.onclick = function () {
    data.s.name = n.value.trim().slice(0, 20);
    data.s.about = a.value.trim().slice(0, 60);
    save();
    closeModal();
    show();
  };
  openModal("Профиль", [n, a, ok]);
}

function renderSettings() {
  var box = $("set-main");
  box.innerHTML = "";
  var pr = el("button", "prof");
  pr.appendChild(mkAv(data.s.name || "Я", "big"));
  var tx = el("div");
  tx.appendChild(el("div", "pn", data.s.name || "Без имени"));
  tx.appendChild(el("div", "pa", data.s.about || "Нажмите, чтобы изменить профиль"));
  pr.appendChild(tx);
  pr.onclick = editProfile;
  box.appendChild(pr);
  SECTIONS.forEach(function (s) {
    var r = el("button", "srow");
    var i = el("span", "ico"); i.innerHTML = ic(s.i, 22);
    r.appendChild(i);
    r.appendChild(el("span", "", s.t));
    if (s.val) r.appendChild(el("span", "val", s.val));
    var ch = el("span", "chev"); ch.innerHTML = ic("chev", 18);
    r.appendChild(ch);
    r.onclick = function () {
      if (s.go) { tab = "chats"; cur = "fav"; show(); }
      else if (s.soon) toast("Скоро");
      else { sub = s.k; show(); }
    };
    box.appendChild(r);
  });
}

function toggleRow(label, obj, key) {
  var r = el("div", "lrow");
  r.appendChild(el("span", "", label));
  var sw = el("button", "sw" + (obj[key] ? " on" : ""));
  sw.onclick = function () { obj[key] = !obj[key]; save(); sw.classList.toggle("on", obj[key]); };
  r.appendChild(sw);
  return r;
}

function segRow(label, opts, obj, key, after) {
  var r = el("div", "blk");
  r.appendChild(el("div", "lbl", label));
  var seg = el("div", "seg");
  opts.forEach(function (o) {
    var b = el("button", obj[key] === o[0] ? "on" : "", o[1]);
    b.onclick = function () {
      obj[key] = o[0];
      save();
      Array.prototype.forEach.call(seg.children, function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      if (after) after();
    };
    seg.appendChild(b);
  });
  r.appendChild(seg);
  return r;
}

function colorRow() {
  var r = el("div", "blk");
  r.appendChild(el("div", "lbl", "Цвет сообщений"));
  var box = el("div", "colors");
  ["#6d4fd6", "#2b6fe0", "#1f9d78", "#e0701f"].forEach(function (c) {
    var b = el("button", data.s.color === c ? "on" : "");
    b.style.background = c;
    b.onclick = function () {
      data.s.color = c;
      save();
      applySettings();
      Array.prototype.forEach.call(box.children, function (x) { x.classList.remove("on"); });
      b.classList.add("on");
    };
    box.appendChild(b);
  });
  r.appendChild(box);
  return r;
}

var clearArmed = false;
function renderSub(k) {
  var box = $("set-sub");
  box.innerHTML = "";
  var sec = SECTIONS.filter(function (x) { return x.k === k; })[0];
  setHeader({ back: function () { sub = null; show(); }, title: sec ? sec.t : "" });
  var later = "Эти параметры сохраняются, но начнут действовать, когда у Тараса появится сервер.";
  if (k === "notif") {
    box.appendChild(toggleRow("Звук", data.s.notif, "sound"));
    box.appendChild(toggleRow("Вибрация", data.s.notif, "vibro"));
    box.appendChild(toggleRow("Показывать текст сообщения", data.s.notif, "preview"));
    box.appendChild(el("div", "note", later));
  } else if (k === "priv") {
    box.appendChild(segRow("Кто может звонить", [["all", "Все"], ["contacts", "Только контакты"]], data.s.priv, "calls"));
    box.appendChild(segRow("Кто может приглашать в группы", [["all", "Все"], ["contacts", "Только контакты"]], data.s.priv, "invite"));
    box.appendChild(el("div", "note", later));
  } else if (k === "msg") {
    box.appendChild(segRow("Размер текста", [["s", "Мелкий"], ["m", "Средний"], ["l", "Крупный"]], data.s, "size", applySettings));
  } else if (k === "look") {
    box.appendChild(segRow("Тема", [["auto", "Авто"], ["light", "Светлая"], ["dark", "Тёмная"]], data.s, "theme", applySettings));
    box.appendChild(colorRow());
  } else if (k === "about") {
    box.appendChild(el("div", "note", "Тарас 0.3. Прототип мессенджера: пока все данные хранятся только на этом телефоне."));
    var d = el("button", "danger", "Удалить все данные");
    d.onclick = function () {
      if (!clearArmed) {
        clearArmed = true;
        d.textContent = "Нажмите ещё раз, чтобы удалить";
        setTimeout(function () { clearArmed = false; d.textContent = "Удалить все данные"; }, 3000);
        return;
      }
      clearArmed = false;
      data = defaults();
      cur = null; sub = null;
      save();
      applySettings();
      show();
    };
    box.appendChild(d);
  }
}

// ---------- Главная функция отображения ----------
function show() {
  var chat = (tab === "chats" && cur) ? chatById(cur) : null;
  if (tab === "chats" && cur && !chat) cur = null;
  openMsg = null;
  ["chats", "chat", "contacts", "calls", "settings"].forEach(function (k) { $("v-" + k).hidden = true; });
  var inChat = !!chat;
  var onList = tab === "chats" && !inChat;
  $("sbar").hidden = !((onList || tab === "contacts") && searchOn);
  $("chips").hidden = !onList;
  $("fab").hidden = !onList;
  $("nav").hidden = inChat;
  $("emoji").hidden = true;
  Array.prototype.forEach.call($("nav").children, function (b) {
    b.classList.toggle("on", b.getAttribute("data-tab") === tab);
  });
  var searchBtn = ["search", toggleSearch, "Поиск"];

  if (inChat) {
    $("v-chat").hidden = false;
    setHeader({
      back: function () { cur = null; show(); },
      av: chat.name,
      title: chat.name,
      sub: TYPES[chat.type].toLowerCase() + (chat.messages.length ? " · сообщений: " + chat.messages.length : ""),
      acts: [["phone", function () { toast("Звонки появятся вместе с сервером"); }, "Звонок"], ["more", chatMenu, "Меню"]]
    });
    renderChat(true);
    syncAct();
  } else if (tab === "chats") {
    $("v-chats").hidden = false;
    setHeader({ title: "Чаты", acts: [searchBtn] });
    renderChips();
    renderChats();
  } else if (tab === "contacts") {
    $("v-contacts").hidden = false;
    setHeader({ title: "Контакты", acts: [searchBtn, ["plus", addContact, "Добавить"]] });
    renderContacts();
  } else if (tab === "calls") {
    $("v-calls").hidden = false;
    setHeader({ title: "Звонки" });
  } else {
    $("v-settings").hidden = false;
    $("set-main").hidden = !!sub;
    $("set-sub").hidden = !sub;
    if (sub) renderSub(sub);
    else {
      setHeader({ title: "Настройки" });
      renderSettings();
    }
  }
}

function toggleSearch() {
  searchOn = !searchOn;
  if (!searchOn) q = "";
  $("q").value = q;
  show();
  if (searchOn) $("q").focus();
}
$("q").oninput = function () {
  q = this.value;
  if (tab === "contacts") renderContacts(); else renderChats();
};

// ---------- События ----------
Array.prototype.forEach.call($("nav").children, function (b) {
  b.onclick = function () {
    tab = b.getAttribute("data-tab");
    cur = null; sub = null; q = ""; searchOn = false;
    $("q").value = "";
    show();
  };
});
$("fab").onclick = newChat;
$("call-btn").onclick = function () { toast("Звонки появятся вместе с сервером"); };
$("clip").onclick = function () { toast("Отправка файлов появится позже"); };

$("input").oninput = syncAct;
$("act").onclick = function (e) {
  if (!$("input").value.trim()) { e.preventDefault(); toast("Голосовые сообщения появятся позже"); }
};
$("form").onsubmit = function (e) {
  e.preventDefault();
  var t = $("input").value.trim();
  var c = chatById(cur);
  if (!t || !c) return;
  c.messages.push({ text: t.slice(0, 2000), time: Date.now() });
  if (c.messages.length > 300) c.messages.shift();
  save();
  $("input").value = "";
  $("emoji").hidden = true;
  openMsg = null;
  renderChat(true);
  syncAct();
};

EMOJI.forEach(function (em) {
  var b = el("button", "", em);
  b.type = "button";
  b.onclick = function () {
    var i = $("input");
    var a = i.selectionStart == null ? i.value.length : i.selectionStart;
    var z = i.selectionEnd == null ? a : i.selectionEnd;
    i.value = i.value.slice(0, a) + em + i.value.slice(z);
    var p = a + em.length;
    try { i.setSelectionRange(p, p); } catch (e) {}
    syncAct();
  };
  $("emoji").appendChild(b);
});
$("emoji-btn").onclick = function () { $("emoji").hidden = !$("emoji").hidden; };

try {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applySettings);
} catch (e) {}

applySettings();
show();
<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Тарас</title>
<style>
:root{--bg:#f2f2f7;--panel:#fff;--ink:#1b1b28;--muted:#7c7c90;--line:#e2e2ea;--mine:#6d4fd6;--fs:16px}
:root.dark{--bg:#15151f;--panel:#1d1d2b;--ink:#f1f1f7;--muted:#8d8da3;--line:#2b2b3d}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{height:100%;margin:0}
body{font-family:system-ui,-apple-system,Roboto,sans-serif;background:var(--bg);color:var(--ink);display:flex;flex-direction:column}
[hidden]{display:none!important}
button{font:inherit;color:inherit;cursor:pointer}
svg{display:block}
header{display:flex;align-items:center;gap:10px;padding:calc(8px + env(safe-area-inset-top,0px)) 8px 8px 12px;background:var(--panel);border-bottom:1px solid var(--line);min-height:56px}
.htext{flex:1;min-width:0}
.htext h1{margin:0;font-size:19px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#h-sub{font-size:12px;color:var(--muted)}
#h-sub:empty{display:none}
#h-act{display:flex}
.ib{background:none;border:0;padding:8px;color:var(--ink);display:flex}
.av{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;flex:none}
.av.big{width:64px;height:64px;font-size:26px}
#sbar{padding:8px 12px;background:var(--panel)}
.tin,#q{width:100%;font-size:16px;padding:12px 14px;border:1px solid var(--line);border-radius:14px;background:var(--bg);color:var(--ink);outline:none;margin:0 0 12px}
#q{margin:0;border-radius:22px}
.tin:focus-visible,#q:focus-visible{border-color:var(--mine)}
#chips{display:flex;gap:8px;padding:8px 12px;overflow-x:auto;background:var(--panel);border-bottom:1px solid var(--line)}
.fc{padding:6px 14px;border-radius:16px;border:1px solid var(--line);background:var(--panel);white-space:nowrap;font-size:14px}
.fc.on{background:var(--mine);color:#fff;border-color:transparent}
main{flex:1;min-height:0;display:flex;flex-direction:column;position:relative}
.v{flex:1;min-height:0;display:flex;flex-direction:column}
.scroll{overflow-y:auto;flex:1}
.item{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--line);padding:12px 16px}
.item .av{width:48px;height:48px;font-size:19px}
.item .mid{flex:1;min-width:0}
.item .name{font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.item .prev{color:var(--muted);font-size:14px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.item .when{color:var(--muted);font-size:12px;align-self:flex-start;margin-top:4px;flex:none}
.hint{margin:auto;padding:24px;color:var(--muted);text-align:center;font-size:15px}
.cta{display:flex;flex-direction:column;align-items:center;gap:10px;margin:auto;padding:24px;text-align:center;color:var(--muted)}
.cta small{font-size:13px;max-width:280px}
.btn{border:0;border-radius:22px;padding:12px 22px;background:var(--mine);color:#fff;font-weight:700;width:100%}
.cta .btn{width:auto}
.fab{position:fixed;right:16px;bottom:calc(76px + env(safe-area-inset-bottom,0px));width:56px;height:56px;border-radius:50%;border:0;background:linear-gradient(135deg,var(--mine),color-mix(in srgb,var(--mine) 65%,#fff));color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.3)}
#messages{flex:1;min-height:0;overflow-y:auto;padding:16px 12px;display:flex;flex-direction:column;gap:8px;background:radial-gradient(circle at 20% 0%,color-mix(in srgb,var(--mine) 16%,transparent),transparent 60%),var(--bg)}
.row{display:flex;flex-direction:column;align-items:flex-end;max-width:82%;align-self:flex-end}
.msg{padding:8px 12px 5px;border-radius:18px 18px 4px 18px;background:linear-gradient(135deg,var(--mine),color-mix(in srgb,var(--mine) 65%,#fff));color:#fff;font-size:var(--fs);overflow-wrap:anywhere;white-space:pre-wrap}
.time{font-size:11px;opacity:.7;text-align:right;margin-top:2px}
.chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;justify-content:flex-end}
.chip{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:2px 9px;font-size:13px}
.rbar{display:flex;align-items:center;gap:2px;margin-top:6px;background:var(--panel);border:1px solid var(--line);border-radius:22px;padding:4px 6px}
.rbar button{background:none;border:0;font-size:22px;padding:4px 6px}
.rbar .rdel{font-size:13px;color:#e5534b;padding:4px 8px}
.empty{margin:auto;color:var(--muted);text-align:center}
#emoji{display:grid;grid-template-columns:repeat(8,1fr);max-height:168px;overflow-y:auto;background:var(--panel);border-top:1px solid var(--line);padding:6px}
#emoji button{background:none;border:0;font-size:24px;padding:6px 0}
#form{display:flex;align-items:center;gap:6px;padding:8px 10px;background:var(--panel);border-top:1px solid var(--line)}
.pill{flex:1;min-width:0;display:flex;align-items:center;background:var(--bg);border-radius:24px;padding:0 4px}
.pill .ib{color:var(--muted);padding:8px 6px}
#input{flex:1;min-width:0;border:0;background:transparent;font-size:16px;padding:12px 4px;color:var(--ink);outline:none}
#act{width:44px;height:44px;border:0;border-radius:50%;background:none;color:var(--muted);display:flex;align-items:center;justify-content:center;flex:none}
#act.go{background:linear-gradient(135deg,var(--mine),color-mix(in srgb,var(--mine) 65%,#fff));color:#fff}
.prof{display:flex;align-items:center;gap:14px;padding:18px 16px;background:var(--panel);margin-bottom:12px;width:100%;border:0;text-align:left}
.prof .pn{font-size:18px;font-weight:700}
.prof .pa{color:var(--muted);font-size:14px}
.srow{display:flex;align-items:center;gap:14px;padding:14px 16px;background:var(--panel);border:0;border-bottom:1px solid var(--line);width:100%;text-align:left}
.srow .ico{color:var(--mine);display:flex}
.srow>span:nth-child(2){flex:1}
.srow .val{color:var(--muted);font-size:14px}
.srow .chev{color:var(--muted);display:flex}
.lrow{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;background:var(--panel);border-bottom:1px solid var(--line)}
.blk{padding:12px 16px;background:var(--panel);border-bottom:1px solid var(--line)}
.blk .lbl{margin-bottom:8px}
.lbl{color:var(--muted);font-size:14px}
.sw{width:46px;height:28px;border-radius:14px;border:0;background:var(--line);position:relative;flex:none}
.sw::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:left .15s}
.sw.on{background:var(--mine)}
.sw.on::after{left:21px}
.seg{display:flex;border:1px solid var(--line);border-radius:12px;overflow:hidden;margin-bottom:12px}
.blk .seg{margin-bottom:0}
.seg button{flex:1;padding:10px 4px;background:var(--panel);border:0}
.seg button.on{background:var(--mine);color:#fff}
.colors{display:flex;gap:14px}
.colors button{width:40px;height:40px;border-radius:50%;border:3px solid transparent}
.colors button.on{border-color:var(--ink)}
.note{padding:12px 16px;color:var(--muted);font-size:13px}
.danger{margin:16px;width:calc(100% - 32px);padding:12px;border:1px solid #e5534b;border-radius:12px;background:none;color:#e5534b}
nav{display:flex;background:var(--panel);border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom,0px)}
nav button{flex:1;padding:8px 0 6px;background:none;border:0;color:var(--muted);font-size:11px;display:flex;flex-direction:column;align-items:center;gap:3px}
nav button.on{color:var(--mine);font-weight:700}
#modal{position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;z-index:10}
#mbox{width:100%;max-height:85%;overflow-y:auto;background:var(--panel);border-radius:20px 20px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px))}
.mt{font-weight:700;font-size:18px;margin-bottom:4px}
.ms{color:var(--muted);font-size:14px;margin-bottom:12px}
.mi{display:block;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--line);padding:14px 4px;font-size:16px}
.mi.red{color:#e5534b}
#toast{position:fixed;left:50%;bottom:calc(90px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:#2a2a38;color:#fff;padding:10px 16px;border-radius:18px;font-size:14px;max-width:86%;text-align:center;z-index:20}
</style>
</head>
<body>
<header>
  <button id="h-back" class="ib" hidden aria-label="Назад"></button>
  <div id="h-av" class="av" hidden></div>
  <div class="htext"><h1 id="h-title">Тарас</h1><div id="h-sub"></div></div>
  <div id="h-act"></div>
</header>
<div id="sbar" hidden><input id="q" type="text" placeholder="Поиск" autocomplete="off"></div>
<div id="chips" hidden></div>
<main>
  <section id="v-chats" class="v" hidden><div id="chat-list" class="scroll"></div></section>
  <section id="v-chat" class="v" hidden>
    <div id="messages"></div>
    <div id="emoji" hidden></div>
    <form id="form">
      <div class="pill">
        <button id="emoji-btn" type="button" class="ib" aria-label="Эмодзи"><span data-ic="smile"></span></button>
        <input id="input" type="text" placeholder="Сообщение" autocomplete="off">
        <button id="clip" type="button" class="ib" aria-label="Прикрепить"><span data-ic="clip"></span></button>
      </div>
      <button id="act" type="submit" aria-label="Отправить"></button>
    </form>
  </section>
  <section id="v-contacts" class="v" hidden><div id="contact-list" class="scroll"></div></section>
  <section id="v-calls" class="v" hidden>
    <div class="cta">
      <span data-ic="phone" data-s="48"></span>
      <div>Звонков пока нет</div>
      <small>Звонки заработают, когда у Тараса появится свой сервер.</small>
      <button id="call-btn" class="btn">Позвонить</button>
    </div>
  </section>
  <section id="v-settings" class="v" hidden>
    <div id="set-main" class="scroll"></div>
    <div id="set-sub" class="scroll" hidden></div>
  </section>
  <button id="fab" class="fab" hidden aria-label="Новый чат"><span data-ic="plus" data-s="28"></span></button>
</main>
<nav id="nav">
  <button data-tab="contacts"><span data-ic="users"></span><span>Контакты</span></button>
  <button data-tab="calls"><span data-ic="phone"></span><span>Звонки</span></button>
  <button data-tab="chats" class="on"><span data-ic="chat"></span><span>Чаты</span></button>
  <button data-tab="settings"><span data-ic="sliders"></span><span>Настройки</span></button>
</nav>
<div id="modal" hidden><div id="mbox"></div></div>
<div id="toast" hidden></div>

<script src="app1.js"></script>
<script src="app2.js"></script>
</body>
</html>
