(function() {
  var MODE_ATTR = "data-theme";
  var STORAGE_KEY = "theme.v1";
  var PRESS_CYCLE = ["day", "night"];
  var GLYPHS = {"auto": "◐", "day": "☀", "night": "☾"};
  var LABELS = {"auto": "Авто по солнцу", "day": "Дневная тема", "night": "Ночная тема"};

  var btn = document.getElementById("themeToggle");
  if (!btn) return;
  var syncBtn = function(state) {
    var g = GLYPHS[state] || "◐";
    var l = (LABELS[state] || "Тема") + " — переключить";
    btn.textContent = g;
    btn.setAttribute("aria-label", l);
    btn.setAttribute("title", l);
  };
  var initState = "auto";
  try {
    var stored = localStorage.getItem(STORAGE_KEY);
    if (stored && LABELS[stored]) initState = stored;
  } catch (e) {}
  syncBtn(initState);

  btn.addEventListener("click", function() {
    var rendered = document.documentElement.getAttribute(MODE_ATTR) || PRESS_CYCLE[0];
    var idx = PRESS_CYCLE.indexOf(rendered);
    var next = PRESS_CYCLE[(idx + 1) % PRESS_CYCLE.length];
    try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    if (window.__applyTheme) window.__applyTheme();
    syncBtn(next);
  });
})();
