(function () {
  // Set to false once the remaining 14 pages are built and linked
  const CONCEPT_PREVIEW = true;

  /* ------------------------------------------------------------------
     1. Header scroll elevation + reveal chat widget after Hero scroll
  ------------------------------------------------------------------ */
  const header = document.querySelector("#site-header");
  const chatWidget = document.querySelector(".chat-widget");
  if (header || chatWidget) {
    const syncScroll = () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 40);
      const chatOpen = document.querySelector("#chat-panel")?.classList.contains("open");
      chatWidget?.classList.toggle("is-visible", window.scrollY > 280 || Boolean(chatOpen));
    };
    window.addEventListener("scroll", syncScroll, { passive: true });
    syncScroll();
  }

  /* ------------------------------------------------------------------
     2. Dropdown & Mobile Drawer Navigation
  ------------------------------------------------------------------ */
  document.querySelectorAll(".nav-item.has-dropdown").forEach((item) => {
    const btn = item.querySelector(".nav-dropdown-toggle");
    if (!btn) return;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !item.classList.contains("is-open");
      document.querySelectorAll(".nav-item.has-dropdown.is-open").forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove("is-open");
          openItem.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false");
        }
      });
      item.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  document.addEventListener("click", () => {
    document.querySelectorAll(".nav-item.has-dropdown.is-open").forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false");
    });
  });

  const navToggle = document.querySelector(".nav-toggle");
  const mobileDrawer = document.querySelector("#mobile-drawer");
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = mobileDrawer.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  /* ------------------------------------------------------------------
     3. Cortiva Interactive Service Tabs + Clickable Peek Preview
  ------------------------------------------------------------------ */
  const srvRoot = document.querySelector("#service-tabs-root");
  if (srvRoot) {
    const services = [
      {
        badge: "01 · Физлица",
        title: "Банкротство физических лиц",
        desc: "Списание долгов через суд или внесудебную процедуру. Анкета, сопровождение и статусы в личном кабинете.",
        img: "assets/img/03-service-fl.jpg",
        href: "service-bankruptcy-fl.html",
        peekLabel: "02 · Юрлица",
        peekTitle: "Банкротство юридических лиц",
        peekImg: "assets/img/04-service-ul.jpg",
      },
      {
        badge: "02 · Юрлица",
        title: "Банкротство юридических лиц",
        desc: "Сопровождение процедуры для компаний: анализ, документы, контроль этапов и оплата в кабинете.",
        img: "assets/img/04-service-ul.jpg",
        href: "service-bankruptcy-ul.html",
        peekLabel: "01 · Физлица",
        peekTitle: "Банкротство физических лиц",
        peekImg: "assets/img/03-service-fl.jpg",
      },
    ];

    let activeIdx = 0;
    const tabs = [...srvRoot.querySelectorAll("[data-service-idx]")];
    const imgEl = srvRoot.querySelector("#srv-img");
    const badgeEl = srvRoot.querySelector("#srv-badge");
    const titleEl = srvRoot.querySelector("#srv-title");
    const descEl = srvRoot.querySelector("#srv-desc");
    const bulletsEl = srvRoot.querySelector("#srv-bullets");
    const ctaEl = srvRoot.querySelector("#srv-cta");
    const peekBtn = srvRoot.querySelector("#srv-peek");
    const peekImg = srvRoot.querySelector("#srv-peek-img");
    const peekLabel = srvRoot.querySelector("#srv-peek-label");
    const peekTitle = srvRoot.querySelector("#srv-peek-title");

    const selectService = (idx) => {
      activeIdx = idx;
      const item = services[idx];
      tabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (imgEl) {
        imgEl.src = item.img;
        imgEl.alt = item.title;
      }
      if (badgeEl) badgeEl.textContent = item.badge;
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;
      if (ctaEl) ctaEl.setAttribute("href", item.href);
      if (peekImg) peekImg.src = item.peekImg;
      if (peekLabel) peekLabel.textContent = item.peekLabel;
      if (peekTitle) peekTitle.textContent = item.peekTitle;
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => selectService(Number(tab.dataset.serviceIdx)));
    });

    peekBtn?.addEventListener("click", () => {
      selectService(activeIdx === 0 ? 1 : 0);
    });
  }

  /* ------------------------------------------------------------------
     4. Scroll Reveal Observer
  ------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealNodes.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    revealNodes.forEach((el) => io.observe(el));
  } else {
    revealNodes.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------
     5. Interactive Bankruptcy Quiz
  ------------------------------------------------------------------ */
  const quizRoot = document.querySelector("#bankruptcy-quiz");
  if (quizRoot) {
    const questions = [
      {
        title: "Какова общая сумма ваших долгов?",
        hint: "Кредиты, МФО, налоги, ЖКХ и другие обязательства.",
        answers: [
          { label: "Меньше 50 000 ₽", score: 0 },
          { label: "От 50 000 до 500 000 ₽", score: 1 },
          { label: "Более 500 000 ₽", score: 2 },
        ],
      },
      {
        title: "Можете ли вы сейчас обслуживать платежи?",
        hint: "Просрочки, требования коллекторов, аресты счетов.",
        answers: [
          { label: "Плачу вовремя", score: 0 },
          { label: "Иногда задерживаю", score: 1 },
          { label: "Не могу платить / уже просрочки", score: 2 },
        ],
      },
      {
        title: "Есть ли имущество сверх необходимого?",
        hint: "Например, вторая квартира, дорогой автомобиль.",
        answers: [
          { label: "Да, есть ликвидное имущество", score: 0 },
          { label: "Только необходимое / ничего лишнего", score: 2 },
          { label: "Не уверен(а)", score: 1 },
        ],
      },
      {
        title: "Есть ли у вас стабильный официальный доход?",
        hint: "Зарплата, пенсия, бизнес.",
        answers: [
          { label: "Да, доход стабильный", score: 1 },
          { label: "Доход нерегулярный", score: 2 },
          { label: "Дохода почти нет", score: 2 },
        ],
      },
      {
        title: "Готовы ли вы собрать документы и пройти процедуру?",
        hint: "Паспорт, справки о долгах, сведения об имуществе.",
        answers: [
          { label: "Да, готов(а) начать", score: 2 },
          { label: "Нужна консультация", score: 1 },
          { label: "Пока только узнаю", score: 0 },
        ],
      },
    ];

    const totalSteps = questions.length + 1;
    let index = 0;
    const scoreHistory = [];

    const questionEl = quizRoot.querySelector("#quiz-question");
    const answersEl = quizRoot.querySelector("#quiz-answers");
    const questionsPanel = quizRoot.querySelector("#quiz-step-questions");
    const contactsEl = quizRoot.querySelector("#quiz-contacts");
    const resultEl = quizRoot.querySelector("#quiz-result");
    const panels = quizRoot.querySelectorAll(".quiz-panel");
    const stepLabel = quizRoot.querySelector("#quiz-step-label");
    const segments = [...quizRoot.querySelectorAll("#quiz-segments .quiz-seg")];
    const badge = quizRoot.querySelector("#quiz-badge");
    const resultTitle = quizRoot.querySelector("#quiz-result-title");
    const resultText = quizRoot.querySelector("#quiz-result-text");
    const restartBtn = quizRoot.querySelector("#quiz-restart");
    const backBtn = quizRoot.querySelector("#quiz-back");

    const showPanel = (panel) => {
      panels.forEach((el) => el.classList.toggle("is-active", el === panel));
    };

    const syncSegments = (activeIdx, allDone = false) => {
      segments.forEach((seg, i) => {
        seg.classList.toggle("is-done", allDone || i < activeIdx);
        seg.classList.toggle("is-current", !allDone && i === activeIdx);
      });
    };

    const renderQuestion = () => {
      const q = questions[index];
      showPanel(questionsPanel);
      stepLabel.textContent = `Шаг ${index + 1} из ${totalSteps}`;
      syncSegments(index);
      if (backBtn) backBtn.hidden = index === 0;

      questionEl.querySelector("h3").textContent = q.title;
      questionEl.querySelector("p").textContent = q.hint;
      answersEl.innerHTML = "";

      q.answers.forEach((answer, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-answer-btn";
        btn.innerHTML = `
          <span class="quiz-answer-btn__key" aria-hidden="true">0${i + 1}</span>
          <span class="quiz-answer-btn__label">${answer.label}</span>
          <span class="quiz-answer-btn__arrow" aria-hidden="true">→</span>
        `;
        btn.addEventListener("click", () => {
          scoreHistory[index] = answer.score;
          index += 1;
          if (index < questions.length) {
            renderQuestion();
          } else {
            showContacts();
          }
        });
        answersEl.appendChild(btn);
      });
    };

    const showContacts = () => {
      showPanel(contactsEl);
      stepLabel.textContent = `Шаг ${totalSteps} из ${totalSteps}`;
      syncSegments(questions.length);
      if (backBtn) backBtn.hidden = false;
    };

    const finish = () => {
      const score = scoreHistory.reduce((acc, v) => acc + (v || 0), 0);
      showPanel(resultEl);
      stepLabel.textContent = "Готово · Результат";
      syncSegments(totalSteps, true);
      if (backBtn) backBtn.hidden = true;

      if (score >= 7) {
        badge.className = "quiz-result__badge ok";
        badge.textContent = "Предварительно доступно";
        resultTitle.textContent = "Похоже, оформление банкротства может вам подойти";
        resultText.textContent =
          "По ответам есть признаки, при которых процедуру часто рассматривают. Мы получили ваши контакты — специалист Велес может уточнить детали и перечень документов.";
      } else if (score >= 4) {
        badge.className = "quiz-result__badge warn";
        badge.textContent = "Нужна консультация";
        resultTitle.textContent = "Ситуация неоднозначная — лучше обсудить со специалистом";
        resultText.textContent =
          "Часть ответов указывает на возможность процедуры, но нужны детали по долгам, имуществу и доходам. Мы свяжемся по указанным контактам.";
      } else {
        badge.className = "quiz-result__badge warn";
        badge.textContent = "Пока не очевидно";
        resultTitle.textContent = "Сейчас банкротство может быть не лучшим шагом";
        resultText.textContent =
          "По быстрой оценке признаки слабые. Всё равно можно получить консультацию — иногда достаточно реструктуризации или другого сценария.";
      }
    };

    backBtn?.addEventListener("click", () => {
      if (index > 0) {
        index -= 1;
        renderQuestion();
      }
    });

    contactsEl.addEventListener("submit", (e) => {
      e.preventDefault();
      finish();
    });

    restartBtn.addEventListener("click", () => {
      index = 0;
      scoreHistory.length = 0;
      contactsEl.reset();
      renderQuestion();
    });

    renderQuestion();
  }

  /* ------------------------------------------------------------------
     6. Online Chat Widget
  ------------------------------------------------------------------ */
  const chatToggle = document.querySelector("#chat-toggle");
  const chatPanel = document.querySelector("#chat-panel");
  const chatClose = document.querySelector("#chat-close");
  const chatForm = document.querySelector("#chat-form");
  const chatBody = document.querySelector("#chat-body");

  const setChatOpen = (open) => {
    if (!chatPanel || !chatToggle) return;
    chatPanel.classList.toggle("open", open);
    chatToggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) chatForm?.querySelector("input")?.focus();
  };

  chatToggle?.addEventListener("click", () => {
    setChatOpen(!chatPanel.classList.contains("open"));
  });

  document.querySelector("#footer-open-chat")?.addEventListener("click", () => {
    chatWidget?.classList.add("is-visible");
    setChatOpen(true);
  });

  chatClose?.addEventListener("click", () => setChatOpen(false));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".nav-item.has-dropdown.is-open").forEach((item) => {
        item.classList.remove("is-open");
        item.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false");
      });
      mobileDrawer?.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
      setChatOpen(false);
    }
  });

  chatForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = chatForm.querySelector("input");
    if (!input || !chatBody || !input.value.trim()) return;

    const user = document.createElement("div");
    user.className = "bubble user";
    user.textContent = input.value.trim();
    chatBody.appendChild(user);
    input.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;

    setTimeout(() => {
      const bot = document.createElement("div");
      bot.className = "bubble bot";
      bot.textContent = "Спасибо! Менеджер Велес ответит вам в ближайшее время.";
      chatBody.appendChild(bot);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 480);
  });

  /* ------------------------------------------------------------------
     7. Cookie Consent Banner
  ------------------------------------------------------------------ */
  const cookieBanner = document.querySelector("#cookie-banner");
  const cookieAccept = document.querySelector("#cookie-accept");
  if (cookieBanner && cookieAccept) {
    let accepted = false;
    try {
      accepted = localStorage.getItem("veles_cookies_accepted") === "1";
    } catch (_) {}

    if (!accepted) {
      cookieBanner.classList.add("is-visible");
      document.body.classList.add("has-cookie-banner");
    }

    cookieAccept.addEventListener("click", () => {
      try {
        localStorage.setItem("veles_cookies_accepted", "1");
      } catch (_) {}
      cookieBanner.classList.remove("is-visible");
      document.body.classList.remove("has-cookie-banner");
    });
  }

  /* ------------------------------------------------------------------
     8. Graceful notice for unbuilt subpages during Homepage review
  ------------------------------------------------------------------ */
  if (CONCEPT_PREVIEW) {
    const toast = document.querySelector("#concept-toast");
    let toastTimer = null;

    const showToast = (label) => {
      if (!toast) return;
      toast.innerHTML = `<strong>Концепт главной на утверждении:</strong> страница «${label}» будет оформлена в этом стиле сразу после согласования главной.`;
      toast.classList.add("is-visible");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3600);
    };

    document.querySelectorAll('a[href$=".html"]').forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href === "index.html") return;
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const heading = link.querySelector("h3")?.textContent?.trim();
        const label = heading || link.textContent.replace(/[→▾↗]/g, "").trim() || href;
        showToast(label);
      });
    });
  }
})();
