(function () {
  /* ------------------------------------------------------------------
     1. Header scroll elevation + reveal chat widget after Hero scroll
  ------------------------------------------------------------------ */
  const header = document.querySelector("#site-header");
  const chatWidget = document.querySelector(".chat-widget");
  const isHomeHero = Boolean(document.querySelector(".hero"));
  if (header || chatWidget) {
    const syncScroll = () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 40);
      const chatOpen = document.querySelector("#chat-panel")?.classList.contains("open");
      const threshold = isHomeHero ? 280 : 120;
      const shortPage = document.documentElement.scrollHeight <= window.innerHeight + 160;
      chatWidget?.classList.toggle("is-visible", window.scrollY > threshold || shortPage || Boolean(chatOpen));
    };
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("resize", syncScroll, { passive: true });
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

  document.querySelectorAll("#footer-open-chat, [data-open-chat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      chatWidget?.classList.add("is-visible");
      setChatOpen(true);
    });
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
     8. Application Forms: Conditional Reveals, File Upload & Submit
  ------------------------------------------------------------------ */
  document.querySelectorAll("[data-reveal-group]").forEach((group) => {
    const sync = () => {
      const checked = group.querySelector("input[type='radio']:checked");
      group.querySelectorAll(".choice-item").forEach((item) => {
        const input = item.querySelector("input[type='radio']");
        item.classList.toggle("is-selected", Boolean(input && input.checked));
      });

      const panels = new Set(
        [...group.querySelectorAll("input[data-reveal]")].map((input) => input.getAttribute("data-reveal"))
      );
      panels.forEach((id) => {
        const panel = document.querySelector(`[data-reveal-panel="${id}"]`);
        if (!panel) return;
        const shouldOpen = Boolean(checked && checked.getAttribute("data-reveal") === id);
        panel.classList.toggle("is-open", shouldOpen);
        if (!shouldOpen) {
          panel.querySelectorAll("input, select, textarea").forEach((field) => {
            if (field.type === "radio" || field.type === "checkbox") {
              field.checked = false;
            } else {
              field.value = "";
            }
          });
          panel.querySelectorAll(".choice-item.is-selected").forEach((el) => el.classList.remove("is-selected"));
          panel.querySelectorAll(".field-reveal.is-open").forEach((el) => el.classList.remove("is-open"));
        }
      });

      if (checked && checked.getAttribute("data-reveal")) {
        const nested = document.querySelector(`[data-reveal-panel="${checked.getAttribute("data-reveal")}"]`);
        nested?.querySelectorAll("[data-reveal-group]").forEach((nestedGroup) => {
          nestedGroup.dispatchEvent(new Event("change"));
        });
      }
    };
    group.addEventListener("change", sync);
    sync();
  });

  const bindUploadZone = (zone, fileInput, uploadList) => {
    if (!zone || !fileInput || !uploadList) return;
    const formatSize = (bytes) => {
      if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
      return `${Math.max(1, Math.round(bytes / 1024))} КБ`;
    };
    const addFiles = (files) => {
      [...files].forEach((file) => {
        const li = document.createElement("li");
        const meta = document.createElement("span");
        meta.className = "upload-list__meta";

        const nameEl = document.createElement("span");
        nameEl.className = "upload-list__name";
        nameEl.textContent = file.name;

        const sizeEl = document.createElement("span");
        sizeEl.className = "upload-list__size";
        sizeEl.textContent = formatSize(file.size);

        meta.append(nameEl, sizeEl);

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "upload-list__remove";
        removeBtn.setAttribute("aria-label", `Удалить файл ${file.name}`);
        removeBtn.textContent = "×";
        removeBtn.addEventListener("click", () => li.remove());

        li.append(meta, removeBtn);
        uploadList.appendChild(li);
      });
    };

    zone.addEventListener("click", () => fileInput.click());
    zone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInput.click();
      }
    });
    fileInput.addEventListener("change", () => {
      addFiles(fileInput.files);
      fileInput.value = "";
    });
    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      zone.classList.add("dragover");
    });
    zone.addEventListener("dragleave", () => zone.classList.remove("dragover"));
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("dragover");
      if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
    });
  };

  bindUploadZone(
    document.querySelector(".upload-zone:not(#profile-upload-zone)"),
    document.querySelector("#docs"),
    document.querySelector("#docs-upload-list")
  );

  bindUploadZone(
    document.querySelector("#profile-upload-zone"),
    document.querySelector("#profile-docs-extra"),
    document.querySelector("#profile-upload-list")
  );

  const applyForm = document.querySelector("#apply-form");
  if (applyForm) {
    applyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const successBox = document.querySelector("#apply-success");
      if (successBox) {
        successBox.hidden = false;
        successBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  /* ------------------------------------------------------------------
     9. Auth & Personal Cabinet Interactions + Status Toast
  ------------------------------------------------------------------ */
  const toast = document.querySelector("#concept-toast");
  let toastTimer = null;

  const showToast = (title, text) => {
    if (!toast) return;
    toast.innerHTML = `<strong>${title}</strong> ${text}`;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3600);
  };

  const authForm = document.querySelector("#auth-form");
  if (authForm) {
    authForm.addEventListener("submit", (e) => {
      e.preventDefault();
      window.location.href = "cabinet.html";
    });
  }

  document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = btn.closest(".password-field")?.querySelector("input");
      if (!input) return;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.classList.toggle("is-shown", show);
      btn.setAttribute("aria-pressed", show ? "true" : "false");
      btn.setAttribute("aria-label", show ? "Скрыть пароль" : "Показать пароль");
    });
  });

  document.querySelector("#register-demo")?.addEventListener("click", () => {
    window.location.href = "cabinet.html";
  });

  // Profile checklist upload + live counter
  const profileCountEl = document.querySelector("#profile-docs-count");
  const syncProfileDocsCount = () => {
    const checklist = document.querySelector("#profile-docs-checklist");
    if (!checklist || !profileCountEl) return;
    const total = checklist.querySelectorAll(".cab-doc-row").length;
    const done = checklist.querySelectorAll(".status-done").length;
    profileCountEl.textContent = `${done} из ${total} загружено`;
  };

  document.querySelectorAll("[data-profile-upload]").forEach((input) => {
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const actions = input.closest(".profile-doc__actions");
      if (!actions) return;
      actions.innerHTML = "";
      const badge = document.createElement("span");
      badge.className = "status status-done";
      badge.textContent = "Загружен";
      const fileName = document.createElement("span");
      fileName.className = "profile-doc__file";
      fileName.textContent = file.name;
      actions.append(badge, fileName);
      syncProfileDocsCount();
      showToast("Файл загружен:", `«${file.name}» добавлен в список документов.`);
    });
  });

  // Demo PDF download notice in Cabinet
  document.querySelectorAll("[data-demo-download]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const name = link.getAttribute("data-demo-download") || "document.pdf";
      showToast("Скачивание PDF:", `файл «${name}» в демо-режиме (подключается из Bitrix24).`);
    });
  });

  // Demo online invoice payment in Cabinet
  document.querySelectorAll("[data-pay-invoice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const invoiceId = btn.getAttribute("data-pay-invoice") || "";
      const row = btn.closest("tr");
      const statusEl = row?.querySelector("[data-invoice-status]");
      if (statusEl) {
        statusEl.className = "status status-done";
        statusEl.textContent = "Оплачен";
      }
      btn.remove();
      const kpiUnpaid = document.querySelector("#kpi-unpaid");
      if (kpiUnpaid) {
        const remaining = document.querySelectorAll("[data-pay-invoice]").length;
        kpiUnpaid.textContent = String(remaining);
      }
      showToast("Оплата принята:", `счёт ${invoiceId} отмечен как оплаченный (демо).`);
    });
  });

  // Cabinet sidebar scroll-spy
  const sideNavLinks = [...document.querySelectorAll('.side-nav a[href^="#"]')];
  if (sideNavLinks.length && "IntersectionObserver" in window) {
    const sections = sideNavLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            sideNavLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }
})();
