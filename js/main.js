/* ============================================================
   Sittal Basyal — Portfolio interactions
   Vanilla JavaScript, no dependencies.
   ============================================================ */
(function () {
  "use strict";

  var SITE = {
    email: "bashyalshittal@gmail.com",
    github: "https://github.com/sittal-basyal",
    linkedin: "https://www.linkedin.com/in/sittal-basyal-5a162a32b/",
    whatsapp: "https://wa.me/sittalbasyal1"
  };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var header = document.getElementById("site-header");
  var toTop = document.querySelector(".to-top");
  var main = document.getElementById("main");
  var footer = document.querySelector(".site-footer");

  document.querySelectorAll("[data-whatsapp]").forEach(function (link) {
    link.setAttribute("href", SITE.whatsapp);
  });

  /* ----------------------------------------------------------
     Mobile menu
     ---------------------------------------------------------- */
  var menu = document.getElementById("mobile-menu");
  var menuToggle = document.getElementById("menu-toggle");
  var menuLabel = menuToggle ? menuToggle.querySelector(".menu-toggle__label") : null;
  var menuOpen = false;

  function setMenu(open, returnFocus) {
    if (!menu || !menuToggle) return;
    menuOpen = open;

    menu.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (menuLabel) menuLabel.textContent = open ? "Close" : "Menu";

    menu.setAttribute("aria-hidden", String(!open));
    menu.inert = !open;
    document.body.classList.toggle("menu-open", open);

    var outside = [main, footer, toTop, document.querySelector(".skip-link")];
    outside.forEach(function (element) {
      if (element) element.inert = open;
    });

    if (open) {
      var firstLink = menu.querySelector("a");
      if (firstLink) {
        window.setTimeout(function () {
          firstLink.focus();
        }, 40);
      }
    } else if (returnFocus) {
      menuToggle.focus();
    }
  }

  if (menu && menuToggle) {
    menuToggle.addEventListener("click", function () {
      setMenu(!menuOpen, false);
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false, false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuOpen) {
        setMenu(false, true);
        return;
      }

      if (event.key !== "Tab" || !menuOpen) return;

      var focusable = Array.prototype.filter.call(
        document.querySelectorAll(
          ".site-header a[href], .site-header button:not([disabled]), .mobile-menu a[href], .mobile-menu button:not([disabled])"
        ),
        function (element) {
          return element.offsetParent !== null;
        }
      );

      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1080 && menuOpen) {
        setMenu(false, false);
      }
    });
  }

  /* ----------------------------------------------------------
     Header, scroll progress, active section, back to top
     ---------------------------------------------------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var sectionIds = [];

  navLinks.forEach(function (link) {
    var id = link.getAttribute("data-nav");
    if (id && sectionIds.indexOf(id) === -1) sectionIds.push(id);
  });

  var sections = sectionIds
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  function updateActiveSection() {
    var scrollY = window.scrollY || window.pageYOffset;
    var headerHeight = header ? header.offsetHeight : 72;
    var marker = scrollY + headerHeight + Math.min(window.innerHeight * 0.28, 260);
    var current = "";

    sections.forEach(function (section) {
      if (section.offsetTop <= marker) {
        current = section.id;
      }
    });

    var atBottom =
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 6;
    if (atBottom && sections.length) {
      current = sections[sections.length - 1].id;
    }

    navLinks.forEach(function (link) {
      if (link.getAttribute("data-nav") === current) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function onScroll() {
    var scrollY = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 4);
    }

    if (toTop) {
      toTop.classList.toggle("is-visible", scrollY > window.innerHeight * 0.7);
    }

    updateActiveSection();
  }

  var scrollQueued = false;
  function requestScrollUpdate() {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(function () {
      scrollQueued = false;
      onScroll();
    });
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  window.addEventListener("load", requestScrollUpdate);
  onScroll();

  document.querySelectorAll("[data-back-to-top]").forEach(function (button) {
    button.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    });
  });

  /* ----------------------------------------------------------
     Reveal on scroll
     ---------------------------------------------------------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealItems.forEach(function (item) {
      item.classList.add("is-in");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px 80px 0px",
        threshold: 0.01
      }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  /* ----------------------------------------------------------
     Shell — streamed responses
     ---------------------------------------------------------- */
  var terminal = document.getElementById("terminal-window");
  var terminalScreen = document.getElementById("terminal-screen");
  var terminalOutput = document.getElementById("terminal-output");
  var terminalForm = document.getElementById("terminal-form");
  var terminalInput = document.getElementById("terminal-input");
  var terminalState = terminal ? terminal.querySelector(".terminal__state") : null;

  if (terminal && terminalScreen && terminalOutput && terminalForm && terminalInput) {
    var commands = ["help", "about", "stack", "work", "contact", "clear"];
    var history = [];
    var historyIndex = 0;
    var busy = false;

    function wait(ms) {
      return new Promise(function (resolve) {
        window.setTimeout(resolve, ms);
      });
    }

    function scrollTerminal() {
      terminalScreen.scrollTop = terminalScreen.scrollHeight;
    }

    function setState(label) {
      if (!terminalState) return;
      terminalState.innerHTML = '<span class="dot" aria-hidden="true"></span>' + label;
    }

    function makeLine(text, modifier, href) {
      var line = document.createElement(href ? "a" : "p");
      line.className = "term-line" + (modifier ? " " + modifier : "");
      if (href) {
        line.href = href;
        line.target = "_blank";
        line.rel = "noopener noreferrer";
      }
      line.textContent = text;
      terminalOutput.appendChild(line);
      scrollTerminal();
      return line;
    }

    function echoCommand(command) {
      var line = document.createElement("p");
      line.className = "term-line";
      line.innerHTML =
        '<span class="prompt-user">sittal</span>' +
        '<span class="prompt-host">@portfolio</span>' +
        '<span class="prompt-path">~</span>' +
        '<span class="prompt-sigil">%</span> ' +
        '<span class="term-echo"></span>';
      line.querySelector(".term-echo").textContent = command;
      terminalOutput.appendChild(line);
      scrollTerminal();
    }

    async function streamLine(text, modifier, gapAfter, href) {
      var line = makeLine("", modifier, href);
      var node = document.createTextNode("");

      if (reduceMotion) {
        line.textContent = text;
        scrollTerminal();
        if (gapAfter) makeLine("", "term-gap");
        return;
      }

      for (var i = 0; i < text.length; i += 1) {
        node.nodeValue += text.charAt(i);
        line.textContent = node.nodeValue;
        if (i % 3 === 0) scrollTerminal();
        await wait(text.charAt(i) === " " ? 12 : 7);
      }

      scrollTerminal();
      if (gapAfter) makeLine("", "term-gap");
    }

    async function streamLines(lines) {
      terminalOutput.setAttribute("aria-busy", "true");
      busy = true;
      setState("Working");
      terminalInput.disabled = true;

      for (var i = 0; i < lines.length; i += 1) {
        var entry = lines[i];
        if (entry === null) {
          makeLine("", "term-gap");
          await wait(50);
          continue;
        }
        await streamLine(entry.text, entry.class, entry.gap, entry.href);
      }

      terminalOutput.setAttribute("aria-busy", "false");
      terminalInput.disabled = false;
      terminalInput.focus();
      busy = false;
      setState("Idle");
    }

    var outputs = {
      help: [
        { text: "about      who I am", class: "term-line--dim" },
        { text: "stack      tools I use" },
        { text: "work       selected projects" },
        { text: "contact    email and profiles" },
        { text: "clear      clear the screen", class: "term-line--dim" }
      ],
      about: [
        { text: "Sittal Basyal — B.Sc. CSIT student, Nepal." },
        { text: "Learning LLM engineering: retrieval, agents," },
        { text: "and generative AI applications." },
        { text: "", gap: true },
        { text: "Open to collaboration.", class: "term-line--good" }
      ],
      stack: [
        { text: "AI      LangChain · LangGraph · RAG", class: "term-line--dim" },
        { text: "Code    Python · JavaScript" },
        { text: "Build   FastAPI · PostgreSQL" },
        { text: "Tools   Git · GitHub · Postman" }
      ],
      work: [
        { text: "Attention Paper AI — retrieval over a paper" },
        { text: "Weather & News Agent — tool-calling agent" },
        { text: "News Summarizer — search and summarize" },
        { text: "Movie Information Extractor — structured output" },
        { text: "Iris Species Classifier — machine learning" },
        { text: "", gap: true },
        { text: "Details and repositories are in the Work section.", class: "term-line--dim" }
      ],
      contact: [
        { text: SITE.email, class: "term-line--accent", href: "mailto:" + SITE.email },
        { text: "github.com/sittal-basyal", class: "term-line--dim", href: SITE.github },
        { text: "linkedin.com/in/sittal-basyal", class: "term-line--dim", href: SITE.linkedin },
        { text: "wa.me/sittalbasyal1", class: "term-line--dim", href: SITE.whatsapp }
      ]
    };

    function clearScreen() {
      terminalOutput.innerHTML = "";
      setState("Idle");
    }

    async function execute(rawCommand) {
      var command = rawCommand.trim().toLowerCase();
      if (!command || busy) return;

      echoCommand(command);

      if (command === "clear" || command === "cls") {
        clearScreen();
        terminalInput.value = "";
        terminalInput.focus();
        return;
      }

      if (outputs[command]) {
        terminalInput.value = "";
        await streamLines(outputs[command]);
        return;
      }

      terminalInput.value = "";
      await streamLines([
        { text: "command not found: " + command, class: "term-line--error" },
        { text: "Type help for the available commands.", class: "term-line--dim" }
      ]);
    }

    function runCommand(rawCommand) {
      var command = rawCommand.trim();
      if (!command || busy) return;

      history.push(command);
      historyIndex = history.length;
      execute(command);
    }

    terminalForm.addEventListener("submit", function (event) {
      event.preventDefault();
      runCommand(terminalInput.value);
    });

    terminalInput.addEventListener("keydown", function (event) {
      if (event.key === "ArrowUp") {
        event.preventDefault();
        if (!history.length) return;
        if (historyIndex > 0) historyIndex -= 1;
        terminalInput.value = history[historyIndex];
        window.setTimeout(function () {
          terminalInput.setSelectionRange(terminalInput.value.length, terminalInput.value.length);
        }, 0);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        if (!history.length) return;
        if (historyIndex < history.length - 1) {
          historyIndex += 1;
          terminalInput.value = history[historyIndex];
        } else {
          historyIndex = history.length;
          terminalInput.value = "";
        }
      } else if (event.key === "Tab") {
        var prefix = terminalInput.value.trim().toLowerCase();
        if (!prefix) return;
        var matches = commands.filter(function (command) {
          return command.indexOf(prefix) === 0;
        });

        if (matches.length === 1) {
          event.preventDefault();
          terminalInput.value = matches[0];
        } else if (matches.length > 1) {
          event.preventDefault();
          makeLine(matches.join("    "), "term-line--dim");
        }
      } else if (event.key === "l" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        clearScreen();
      }
    });

    terminal.addEventListener("click", function (event) {
      if (event.target.closest("button, a, input")) return;
      var selection = window.getSelection();
      if (selection && String(selection).length > 0) return;
      terminalInput.focus();
    });

    document.querySelectorAll("[data-terminal-command]").forEach(function (button) {
      button.addEventListener("click", function () {
        runCommand(button.getAttribute("data-terminal-command"));
      });
    });
  }

  /* ----------------------------------------------------------
     Copy email
     ---------------------------------------------------------- */
  var copyButton = document.querySelector("[data-copy-email]");
  var copyStatus = document.getElementById("copy-status");

  if (copyButton) {
    var resetCopyTimer = null;

    function fallbackCopy(text) {
      var helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      var copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (error) {
        copied = false;
      }
      document.body.removeChild(helper);
      return copied;
    }

    copyButton.addEventListener("click", function () {
      var email = copyButton.getAttribute("data-copy-email") || "";
      var done = function (success) {
        if (!success) {
          if (copyStatus) copyStatus.textContent = "Could not copy the email address.";
          return;
        }

        copyButton.classList.add("is-copied");
        copyButton.setAttribute("aria-label", "Email address copied");
        if (copyStatus) copyStatus.textContent = "Email address copied to clipboard.";

        window.clearTimeout(resetCopyTimer);
        resetCopyTimer = window.setTimeout(function () {
          copyButton.classList.remove("is-copied");
          copyButton.setAttribute("aria-label", "Copy email address");
        }, 2200);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            done(true);
          })
          .catch(function () {
            done(fallbackCopy(email));
          });
      } else {
        done(fallbackCopy(email));
      }
    });
  }

  /* ----------------------------------------------------------
     Copyright year
     ---------------------------------------------------------- */
  var year = document.getElementById("copyright-year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
