(function () {
  function initTimeOfDayTheme() {
    function applyThemeByHour() {
      if (!document.body) return;
      var hour = new Date().getHours();
      var isNight = hour >= 18 || hour < 6;
      document.body.classList.toggle("theme-night", isNight);
      document.documentElement.classList.toggle("theme-night", isNight);
    }

    applyThemeByHour();
    window.setInterval(applyThemeByHour, 5 * 60 * 1000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) {
        applyThemeByHour();
      }
    });
  }

  function initLeafField() {
    var field = document.getElementById("leaf-field");
    if (!field) return;
    var lastWidth = 0;
    var lastHeight = 0;

    var leafPaths = [
      "M50 115C25 86 14 48 50 8c36 40 25 78 0 107z",
      "M50 114C18 94 10 58 28 30C38 14 52 10 63 20C86 40 88 82 50 114Z",
      "M50 115C37 88 34 56 50 10C66 56 63 88 50 115Z",
      "M50 114C43 102 30 98 24 86C17 72 24 60 35 57C27 45 31 31 43 30C43 19 52 14 60 20C67 17 75 23 75 33C85 36 88 48 82 57C91 63 93 78 81 88C70 97 58 101 50 114Z",
      "M50 114C29 90 20 60 26 32C37 24 47 20 58 18C71 23 79 34 82 49C79 67 66 86 50 114Z",
    ];

    var colors = [
      "#9fc8a3",
      "#a8cfac",
      "#b4d7b8",
      "#bfdcc2",
      "#c9e4cc",
      "#d4ebd6",
      "#e1f1e3",
      "#9bc39f",
      "#aacfac",
    ];
    var plantColors = ["#5f8f67", "#6e9e74", "#5a865f", "#719f77", "#7aac80", "#4f7a56"];

    function rand(min, max) {
      return min + Math.random() * (max - min);
    }

    function pick(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function leafSvg(path, className) {
      return (
        '<svg class="' +
        className +
        '" viewBox="0 0 100 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true">' +
        '<path fill="currentColor" d="' +
        path +
        '"/>' +
        '<path d="M50 109C50 89 50 66 50 18" stroke="rgba(245,255,245,0.28)" stroke-width="2.1" stroke-linecap="round" fill="none"/>' +
        "</svg>"
      );
    }

    function renderPlantMarkup(options) {
      var branchCount = options.tall ? 7 : 5;
      var branches = [];
      for (var b = 0; b < branchCount; b += 1) {
        var side = b % 2 === 0 ? -1 : 1;
        var bt = (18 + b * (58 / branchCount) + rand(-4, 4)).toFixed(2);
        var ba = (side * rand(24, 46)).toFixed(2) + "deg";
        var bw = (28 + rand(6, 20)).toFixed(2) + "%";
        var bd = (Number(options.dur) * rand(0.16, 0.62)).toFixed(2) + "s";
        var ld = (Number(options.dur) * rand(0.2, 0.7)).toFixed(2) + "s";
        var leafPath = pick(leafPaths);

        branches.push(
          '<div class="bg-plant__branch" style="--bt:' +
            bt +
            "%;--ba:" +
            ba +
            ";--bw:" +
            bw +
            ";--bd:" +
            bd +
            ";--ld:" +
            ld +
            ';">' +
            '<div class="bg-plant__branch-leaf">' +
            leafSvg(leafPath, "bg-plant__leaf-svg") +
            "</div></div>"
        );
      }

      var crownLeaf = leafSvg(pick(leafPaths), "bg-plant__leaf-svg bg-plant__leaf-svg--crown");
      var variantClass = options.tall ? " bg-plant--tall" : "";

      return (
        '<div class="bg-plant' +
        variantClass +
        '" style="--x:' +
        options.x +
        "%;--y:" +
        options.y +
        "%;--w:" +
        options.w +
        ";--rot:" +
        options.rot +
        ";--sway:" +
        options.sway +
        ";--sway-dur:" +
        options.swayDur +
        ";--dur:" +
        options.dur +
        "s;--delay:" +
        options.delay +
        "s;--fill:" +
        options.fill +
        ";--z:" +
        options.z +
        ";opacity:" +
        options.opacity +
        ';">' +
        '<div class="bg-plant__sway"><div class="bg-plant__cycle">' +
        branches.join("") +
        '<div class="bg-plant__crown" style="--cd:' +
        (Number(options.dur) * 0.58).toFixed(2) +
        's;">' +
        crownLeaf +
        "</div></div></div></div>"
      );
    }

    function buildLeafField() {
      var vw = Math.max(window.innerWidth, 360);
      var vh = Math.max(window.innerHeight, 560);
      lastWidth = vw;
      lastHeight = vh;
      var area = vw * vh;
      var count = Math.max(110, Math.min(220, Math.round(area / 7000)));
      var plantCount = Math.max(20, Math.min(54, Math.round(area / 28000)));
      var markup = [];

      for (var i = 0; i < count; i += 1) {
        var depth = Math.random();
        var y = Math.round(rand(4, 100));
        var x = Math.round(rand(-2, 102));
        var size = (4.5 + depth * 7.5 + rand(0, 3)).toFixed(2);
        var dur = rand(22, 42).toFixed(2);
        var swayDur = rand(6.5, 13.5).toFixed(2);
        var delay = -rand(0, 40).toFixed(2);
        var sway = rand(2.2, 7.2).toFixed(2) + "deg";
        var rot = rand(-36, 36).toFixed(2) + "deg";
        var opacity = (0.35 + depth * 0.58).toFixed(2);
        var color = colors[Math.floor(Math.random() * colors.length)];
        var variant = 1 + Math.floor(Math.random() * 4);
        var path = leafPaths[Math.floor(Math.random() * leafPaths.length)];
        var z = 1 + Math.floor(depth * 10);

        markup.push(
          '<div class="bg-leaf bg-leaf--v' +
            variant +
            '" style="--x:' +
            x +
            "%;--y:" +
            y +
            "%;--w:" +
            size +
            "vmin;--rot:" +
            rot +
            ";--sway:" +
            sway +
            ";--sway-dur:" +
            swayDur +
            "s;--dur:" +
            dur +
            "s;--delay:" +
            delay +
            "s;--fill:" +
            color +
            ";--z:" +
            z +
            ";opacity:" +
            opacity +
            ';">' +
            '<div class="bg-leaf__sway"><div class="bg-leaf__grow">' +
            '<svg viewBox="0 0 100 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true">' +
            '<path fill="currentColor" d="' +
            path +
            '"/>' +
            '<path d="M50 109C50 89 50 66 50 18" stroke="rgba(245,255,245,0.35)" stroke-width="2.3" stroke-linecap="round" fill="none"/>' +
            "</svg></div></div></div>"
        );
      }

      for (var j = 0; j < plantCount; j += 1) {
        var plantDepth = Math.random();
        var plantLowerBand = Math.random() < 0.75;
        var plantY = plantLowerBand ? Math.round(rand(56, 102)) : Math.round(rand(26, 66));
        var plantX = Math.round(rand(-2, 102));
        var plantSize = (10 + plantDepth * 12 + rand(0, 4)).toFixed(2);
        var plantDur = rand(30, 56).toFixed(2);
        var plantSwayDur = rand(8.5, 16.5).toFixed(2);
        var plantDelay = -rand(0, 58).toFixed(2);
        var plantSway = rand(1.8, 5.2).toFixed(2) + "deg";
        var plantRot = rand(-22, 22).toFixed(2) + "deg";
        var plantOpacity = (0.3 + plantDepth * 0.52).toFixed(2);
        var plantColor = pick(plantColors);
        var plantZ = 1 + Math.floor(plantDepth * 9);
        markup.push(
          renderPlantMarkup({
            x: plantX,
            y: plantY,
            w: plantSize + "vmin",
            rot: plantRot,
            sway: plantSway,
            swayDur: plantSwayDur + "s",
            dur: plantDur,
            delay: plantDelay,
            fill: plantColor,
            z: plantZ,
            opacity: plantOpacity,
            tall: false,
          })
        );
      }

      // A few hero plants that grow up to bubble-like heights.
      var tallPlants = [
        { x: 8, y: 104, w: "31vmin", rot: "-10deg", dur: "62s", swayDur: "16s", sway: "2.2deg", delay: "-18s" },
        { x: 24, y: 103, w: "28vmin", rot: "7deg", dur: "58s", swayDur: "14s", sway: "2.6deg", delay: "-6s" },
        { x: 43, y: 105, w: "34vmin", rot: "-4deg", dur: "66s", swayDur: "18s", sway: "1.8deg", delay: "-30s" },
        { x: 63, y: 103, w: "29vmin", rot: "6deg", dur: "60s", swayDur: "15s", sway: "2.4deg", delay: "-12s" },
        { x: 79, y: 104, w: "33vmin", rot: "-8deg", dur: "64s", swayDur: "17s", sway: "2deg", delay: "-24s" },
        { x: 93, y: 105, w: "27vmin", rot: "9deg", dur: "56s", swayDur: "13s", sway: "2.8deg", delay: "-36s" },
      ];

      for (var k = 0; k < tallPlants.length; k += 1) {
        var cfg = tallPlants[k];
        var tallColor = pick(plantColors);
        markup.push(
          renderPlantMarkup({
            x: cfg.x,
            y: cfg.y,
            w: cfg.w,
            rot: cfg.rot,
            sway: cfg.sway,
            swayDur: cfg.swayDur,
            dur: cfg.dur.replace("s", ""),
            delay: cfg.delay.replace("s", ""),
            fill: tallColor,
            z: 3,
            opacity: 0.68,
            tall: true,
          })
        );
      }

      field.innerHTML = markup.join("");
    }

    buildLeafField();

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        var vw = Math.max(window.innerWidth, 360);
        var vh = Math.max(window.innerHeight, 560);
        var dw = Math.abs(vw - lastWidth);
        // Prevent jumpy restarts while scrolling on iPhone (URL bar height changes).
        // Rebuild only when width truly changes (rotation / real layout change).
        if (dw >= 64) {
          buildLeafField();
        }
      }, 300);
    });
  }

  initTimeOfDayTheme();
  initLeafField();

  var bubbles = document.querySelectorAll("[data-bubble]");
  if (!bubbles.length) {
    var yearFallback = document.getElementById("year");
    if (yearFallback) {
      yearFallback.textContent = String(new Date().getFullYear());
    }
    return;
  }

  if (!("IntersectionObserver" in window)) {
    bubbles.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );

    bubbles.forEach(function (el) {
      observer.observe(el);
    });
  }

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
