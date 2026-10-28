/* ============================================================
   Cedric — portfolio scripts
   plain ES2018, no dependencies:
   1. footer year + status bar clock
   2. hero typing effect
   3. reveal-on-scroll
   4. active-section tracking (nav + status bar)
   5. the interactive terminal
   ============================================================ */

(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------- footer year + clock */
  $('#year').textContent = String(new Date().getFullYear());

  var clockEl = $('#sb-clock');
  var tick = function () {
    var d = new Date();
    clockEl.textContent = [d.getHours(), d.getMinutes(), d.getSeconds()]
      .map(function (n) { return String(n).padStart(2, '0'); })
      .join(':');
  };
  tick();
  setInterval(tick, 1000);

  /* ---------------------------------------------------- hero typing */
  var hero = $('.hero');
  var typeEl = $('.js-type');
  var cmd = typeEl.getAttribute('data-text');

  if (reduced) {
    typeEl.textContent = cmd;
    hero.classList.add('done');
  } else {
    var i = 0;
    var step = function () {
      typeEl.textContent = cmd.slice(0, ++i);
      if (i < cmd.length) {
        setTimeout(step, 65 + Math.random() * 90);
      } else {
        hero.classList.add('done');
      }
    };
    setTimeout(step, 600);
  }

  /* ---------------------------------------------------- reveal on scroll */
  var revealables = $$('.reveal');
  if (reduced) {
    revealables.forEach(function (el) { el.classList.add('visible'); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          revealIO.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealables.forEach(function (el) { revealIO.observe(el); });
  }

  /* ---------------------------------------------------- active section tracking */
  var SECTION_LABELS = {
    top: '~', about: 'about', skills: 'skills',
    projects: 'projects', terminal: 'terminal', contact: 'contact'
  };
  var navLinks = $$('.nav a');
  var sbSection = $('#sb-section');

  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var id = e.target.id;
      if (sbSection) sbSection.textContent = SECTION_LABELS[id] || id;
      navLinks.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + id);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

  $$('main section[id]').forEach(function (s) { spy.observe(s); });

  /* ---------------------------------------------------- smooth jump helper */
  var goTo = function (sel) {
    var el = $(sel);
    if (!el) return;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  /* ============================================================
     THE INTERACTIVE TERMINAL
     ============================================================ */
  var output = $('#term-output');
  var input = $('#term-input');
  var win = $('.terminal-live');
  var modeEl = $('#sb-mode');

  /* EDIT: keep these in sync with index.html */
  var EMAIL = 'your.email@example.com';
  var GITHUB = 'github.com/CedtT198';

  var history = [];
  var histIdx = 0;

  /* ---------- fake filesystem ---------- */
  var FILES = {
    'about.txt': [
      'software developer focused on identity and backend systems',
      'building secure, maintainable services',
      'current projects: IDLink and WalletCore',
      "full version: type 'about' or just scroll up"
    ],
    'status.txt': [
      '[x] building backend and identity projects',
      '[x] open to collaboration'
    ],
    'skills.config': [
      '--languages  typescript, java, sql',
      '--backend    nestjs, spring boot, rest, oauth2, oidc',
      '--data       postgresql, redis, kafka',
      '--delivery   docker compose, github actions, maven'
    ],
    'contact.sh': [
      '#!/usr/bin/env bash',
      'echo "email:    ' + EMAIL + '"',
      'echo "github:   ' + GITHUB + '"',
      'echo "response time: < 24h"'
    ],
    'projects/': null
  };

  /* ---------- output helpers ---------- */
  var line = function (text, cls) {
    var div = document.createElement('div');
    div.className = 't-line ' + (cls || 't-out');
    div.textContent = (text === '') ? '\u00A0' : text;
    output.appendChild(div);
  };
  var printLines = function (arr, cls) {
    arr.forEach(function (t) { line(t, cls); });
  };
  var scrollTerm = function () { output.scrollTop = output.scrollHeight; };

  /* ---------- commands ---------- */
  var COMMANDS = {

    help: function () {
      printLines([
        'available commands:',
        '',
        '  about        jump to the about section',
        '  skills       view the tech stack',
        '  projects     jump to the projects section',
        '  contact      how to reach me',
        '  resume       check whether a resume is available',
        '  whoami       identity check',
        '  man cedric   the manual page',
        '  ls           look around',
        '  clear        wipe the screen',
        '',
        'tips: up/down arrows recall history',
        'psst: sudo works here.'
      ]);
    },

    whoami: function () {
      printLines(['Cedric — software developer', "type 'man cedric' for the short version"]);
    },

    about: function () {
      line('→ jumping to ABOUT ...', 't-dim');
      goTo('#about');
    },

    skills: function () {
      line('→ jumping to TOOLKIT ...', 't-dim');
      goTo('#skills');
    },

    projects: function () {
      line('→ jumping to PROJECTS ...', 't-dim');
      goTo('#projects');
    },

    contact: function () {
      printLines(['email:   ' + EMAIL, 'github:  ' + GITHUB, '→ jumping to CONTACT ...'], 't-out');
      goTo('#contact');
    },

    resume: function () {
      line('No resume has been added yet. Use the contact links to get in touch.', 't-dim');
    },

    ls: function () {
      printLines([
        'about.txt       contact.sh',
        'skills.config   status.txt',
        'projects/       ← the section up there'
      ]);
    },

    clear: function () {
      output.textContent = '';
    },

    exit: function () {
      printLines([
        'logout',
        '...just kidding. this tab is yours — the way out is \'contact\'.'
      ]);
    },

    man: function (args) {
      if (!args.length || args[0] !== 'cedric') {
        line('what manual page do you want?', 't-err');
        line('try: man cedric', 't-dim');
        return;
      }
      printLines([
        'CEDRIC(1)              User Commands             CEDRIC(1)',
        '',
        'NAME',
        '     cedric - software developer focused on backend and identity',
        '',
        'SYNOPSIS',
        '     cedric [--backend] [--identity]',
        '',
        'DESCRIPTION',
        '     Builds backend systems for identity and data',
        '     with clear security and data boundaries.',
        '',
        'OPTIONS',
        '     --identity   multi-tenant authentication systems',
        '',
        'SEE ALSO',
        '     ' + EMAIL + ', sudo hire-me',
        '',
        'Cedric 1.0.0            Software Projects         CEDRIC(1)'
      ]);
    },

    /* ------- undocumented extras ------- */
    pwd: function () { line('/home/guest/portfolio'); },
    date: function () { line(new Date().toString()); },
    uname: function () { line('PortfolioOS cedric 1.0.0 x86_64 GNU/Hire-Me'); },
    uptime: function () { line('up since 07.2026 — load average: high (open to offers)'); },
    vim: function () { line('E37: no write since last chance to hire — try :contact instead'); },
    cd: function () { line("cd: nope — the only way out is 'contact'"); },
    rm: function () { line('rm: refusing to delete the portfolio. nice try.'); }
  };

  /* ---------- sudo ---------- */
  var runSudo = function (args) {
    var rest = args.join('').toLowerCase().replace(/[^a-z]/g, '');
    if (rest === 'hireme') {
      printLines([
        '[sudo] password for recruiter: ••••••••',
        '[sudo] permission granted — excellent decision.',
        'opening your mail client ...'
      ]);
      setTimeout(function () {
        window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Job opportunity');
      }, 1200);
    } else {
      line('guest is not in the sudoers file. this incident will be reported.', 't-err');
      line("(kidding. try 'sudo hire-me')", 't-dim');
    }
  };

  /* ---------- cat ---------- */
  var catFile = function (name) {
    if (!name) { line('cat: missing operand', 't-err'); return; }
    if (!(name in FILES)) {
      line('cat: ' + name + ': No such file or directory', 't-err');
      return;
    }
    if (FILES[name] === null) {
      if (name.slice(-1) === '/') {
        line('cat: ' + name + ': Is a directory — scroll up instead', 't-err');
      } else {
        line("cat: " + name + ": binary file — try the 'resume' command", 't-err');
      }
      return;
    }
    printLines(FILES[name]);
  };

  /* ---------- dispatcher ---------- */
  var run = function (raw) {
    line('guest@cedric:~$ ' + raw, 't-cmd');
    var trimmed = raw.trim();
    if (trimmed === '') { scrollTerm(); return; }

    history.push(trimmed);
    histIdx = history.length;

    var parts = trimmed.split(/\s+/);
    var cmd = parts[0].toLowerCase();
    var args = parts.slice(1);

    if (cmd === 'sudo') { runSudo(args); }
    else if (cmd === 'cat') { catFile(args[0]); }
    else if (cmd === 'echo') { line(args.join(' ')); }
    else if (cmd === 'hire-me' || cmd === 'hireme') {
      line('sudo required for that one. literally.', 't-err');
      line('try: sudo hire-me', 't-dim');
    }
    else if (typeof COMMANDS[cmd] === 'function') { COMMANDS[cmd](args); }
    else {
      line('command not found: ' + cmd, 't-err');
      line("try 'help'", 't-dim');
    }
    scrollTerm();
  };

  /* ---------- input wiring ---------- */
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      run(input.value);
      input.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (histIdx > 0) { histIdx--; input.value = history[histIdx]; }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx < history.length - 1) { histIdx++; input.value = history[histIdx]; }
      else { histIdx = history.length; input.value = ''; }
    }
  });

  win.addEventListener('click', function () {
    if (!window.getSelection().toString()) {
      input.focus({ preventScroll: true });
    }
  });

  /* vim mode indicator in the status bar */
  input.addEventListener('focus', function () {
    modeEl.textContent = 'INSERT';
    modeEl.classList.add('insert');
  });
  input.addEventListener('blur', function () {
    modeEl.textContent = 'NORMAL';
    modeEl.classList.remove('insert');
  });

  /* ---------- boot banner ---------- */
  printLines([
    'Last login: ' + new Date().toString().slice(0, 24) + ' from recruiter.localhost',
    'portfolio v1.0 — guest shell',
    "this terminal is real. type 'help' and press enter.",
    ''
  ], 't-dim');
})();



