/* global culturalGroups, festivals, foodClothing, quizQuestions, weatherLocations */

$(function () {
  const storageKeys = {
    theme: "malaysia-theme",
    favoriteGroups: "malaysia-favorite-groups",
    favoriteFestivals: "malaysia-favorite-festivals",
    bestScore: "malaysia-best-score",
    quizState: "malaysia-quiz-state",
    lastSection: "malaysia-last-section",
    scrollPosition: "malaysia-scroll-position"
  };

  const fallbackWeather = [
    { name: "Kuala Lumpur", temperature: "31", wind: "8", note: "Fallback estimate" },
    { name: "Penang", temperature: "30", wind: "10", note: "Fallback estimate" },
    { name: "Kuching", temperature: "29", wind: "7", note: "Fallback estimate" },
    { name: "Kota Kinabalu", temperature: "30", wind: "9", note: "Fallback estimate" }
  ];

  let favoriteGroups = loadArray(storageKeys.favoriteGroups);
  let favoriteFestivals = loadArray(storageKeys.favoriteFestivals);
  let activeCultureFilter = "all";
  let activeFestivalFilter = "all";
  let activeCategoryFilter = "all";
  let quizState = loadQuizState();
  let lastFocusedElement = null;

  initTheme();
  renderQuickLinks();
  renderGroupOptions();
  renderCultures();
  renderFestivals();
  renderFoodClothing();
  renderQuiz();
  bindEvents();
  observeSections();
  revealOnScroll();
  restoreScrollPosition();
  fetchWeather();

  function loadArray(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
      return [];
    }
  }

  function saveArray(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function loadQuizState() {
    try {
      return JSON.parse(sessionStorage.getItem(storageKeys.quizState)) || { index: 0, score: 0, answered: false };
    } catch (error) {
      return { index: 0, score: 0, answered: false };
    }
  }

  function saveQuizState() {
    // sessionStorage is used for current visit quiz progress and resets in a new browser session.
    sessionStorage.setItem(storageKeys.quizState, JSON.stringify(quizState));
  }

  function initTheme() {
    // localStorage is used for persistent theme preference.
    const savedTheme = localStorage.getItem(storageKeys.theme) || "light";
    $("body").attr("data-theme", savedTheme);
    updateThemeButton(savedTheme);
  }

  function updateThemeButton(theme) {
    const nextTheme = theme === "dark" ? "light" : "dark";
    $(".theme-toggle").attr("aria-label", `Switch to ${nextTheme} theme`);
  }

  function renderQuickLinks() {
    const links = [
      { href: "#cultures", title: "Cultural Groups", text: "Compare traditions, attire, language, and food." },
      { href: "#festivals", title: "Festivals", text: "Filter celebrations and bookmark your favourites." },
      { href: "#food-clothing", title: "Food & Clothing", text: "Browse dishes and attire through accessible tabs." },
      { href: "#explore", title: "Live Weather", text: "Load current weather from Open-Meteo." },
      { href: "#quiz", title: "Culture Quiz", text: "Test your knowledge and save your best score." }
    ];

    $("#quick-links").html(links.map(function (item, index) {
      return `
        <a class="quick-card reveal" href="${item.href}">
          <span aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          <strong>${item.title}</strong>
          <small>${item.text}</small>
        </a>
      `;
    }).join(""));
  }

  function renderGroupOptions() {
    $("#group-filter").append(culturalGroups.map(function (group) {
      return `<option value="${group.name}">${group.name}</option>`;
    }).join(""));
  }

  function renderCultures(searchTerm = "") {
    const term = searchTerm.toLowerCase().trim();
    const filteredGroups = culturalGroups.filter(function (group) {
      const combinedText = `${group.name} ${group.region} ${group.language} ${group.attire} ${group.food} ${group.intro} ${group.fact} ${group.traditions.join(" ")}`;
      const searchMatches = combinedText.toLowerCase().includes(term);
      const regionMatches = activeCultureFilter === "all" ||
        group.area === activeCultureFilter ||
        (activeCultureFilter === "Indigenous" && ["Iban", "Kadazan-Dusun", "Melanau"].includes(group.name));
      return searchMatches && regionMatches;
    });

    $("#culture-result-count").text(`${filteredGroups.length} result${filteredGroups.length === 1 ? "" : "s"} shown`);

    if (!filteredGroups.length) {
      $("#culture-grid").html(`
        <div class="empty-state">
          <strong>No matching cultures found.</strong>
          <p>Try a different keyword or choose "All cultures" to reset the filters.</p>
        </div>
      `);
      return;
    }

    $("#culture-grid").html(filteredGroups.map(function (group, index) {
      const isFavorite = favoriteGroups.includes(group.id);
      return `
        <article class="culture-card card reveal" data-group-id="${group.id}">
          <div class="card-image-wrap">
            <img src="${group.image}" alt="${group.alt}" loading="lazy" />
          </div>
          <div class="card-content">
            <div class="card-title-row">
              <h3>${group.name}</h3>
              <button class="icon-button favorite-group ${isFavorite ? "is-favorite" : ""}" type="button" data-id="${group.id}" aria-pressed="${isFavorite}">
                <span aria-hidden="true">*</span>
                <span class="sr-only">${isFavorite ? "Remove favorite" : "Add favorite"} ${group.name}</span>
              </button>
            </div>
            <p class="meta">${group.region}</p>
            <p>${group.intro}</p>
            <p class="highlight-fact"><strong>Cultural fact:</strong> ${group.fact}</p>
            <dl class="fact-list">
              <div><dt>Greeting</dt><dd>${group.greeting}</dd></div>
              <div><dt>Language</dt><dd>${group.language}</dd></div>
              <div><dt>Attire</dt><dd>${group.attire}</dd></div>
              <div><dt>Food</dt><dd>${group.food}</dd></div>
            </dl>
            <button class="button secondary learn-more" type="button" data-group-id="${group.id}">Learn More</button>
          </div>
        </article>
      `;
    }).join(""));

    revealOnScroll();
  }

  function renderFestivals() {
    const filteredFestivals = festivals.filter(function (festival) {
      if (activeFestivalFilter === "all") return true;
      return festival.group.toLowerCase().includes(activeFestivalFilter.toLowerCase());
    });

    $("#festival-grid").html(filteredFestivals.map(function (festival, index) {
      const isFavorite = favoriteFestivals.includes(festival.id);
      return `
        <article class="festival-card card reveal" data-festival-id="${festival.id}">
          <div class="card-image-wrap festival-image">
            <img src="${festival.image}" alt="${festival.name} cultural celebration image" loading="lazy" />
          </div>
          <div class="card-content">
            <div class="card-title-row">
              <h3>${festival.name}</h3>
              <button class="icon-button favorite-festival ${isFavorite ? "is-favorite" : ""}" type="button" data-id="${festival.id}" aria-pressed="${isFavorite}">
                <span aria-hidden="true">*</span>
                <span class="sr-only">${isFavorite ? "Remove favorite" : "Add favorite"} ${festival.name}</span>
              </button>
            </div>
            <p class="badge">${festival.group}</p>
            <p>${festival.description}</p>
            <p class="highlight-fact"><strong>Significance:</strong> ${festival.significance}</p>
            <div class="festival-footer">
              <span>${festival.season}</span>
              <span>${festival.type}</span>
            </div>
            <button class="button secondary read-more-festival" type="button" data-festival-id="${festival.id}">Read More</button>
          </div>
        </article>
      `;
    }).join(""));

    revealOnScroll();
  }

  function renderFoodClothing() {
    const group = $("#group-filter").val();
    const filteredItems = foodClothing.filter(function (item) {
      const categoryMatches = activeCategoryFilter === "all" || item.category === activeCategoryFilter;
      const groupMatches = group === "all" || item.group === group;
      return categoryMatches && groupMatches;
    });

    $("#food-clothing-grid").html(filteredItems.map(function (item, index) {
      return `
        <article class="mosaic-item reveal" data-category="${item.category}">
          <span>${item.category}</span>
          <h3>${item.name}</h3>
          <p>${item.detail}</p>
          <small>${item.group} - ${item.region}</small>
          <div class="item-detail">
            <strong>${item.category === "Food" ? "Ingredients" : "Occasion"}</strong>
            <span>${item.category === "Food" ? item.ingredients : item.occasion}</span>
          </div>
          <div class="item-detail">
            <strong>${item.category === "Food" ? "Dietary note" : "Cultural note"}</strong>
            <span>${item.category === "Food" ? item.dietary : "Respectful use depends on occasion and community context."}</span>
          </div>
        </article>
      `;
    }).join(""));

    revealOnScroll();
  }

  async function fetchWeather() {
    // REST API use: Open-Meteo current weather is loaded with fetch + async/await.
    $("#refresh-weather").prop("disabled", true).addClass("is-loading");
    $("#weather-status").text("Loading live weather from Open-Meteo...");
    $("#weather-grid").html(weatherLocations.map(function (location) {
      return `
        <article class="weather-card loading">
          <div class="skeleton media"></div>
          <div class="skeleton line"></div>
          <div class="skeleton line short"></div>
          <p>Loading ${location.name} weather...</p>
        </article>
      `;
    }).join(""));

    try {
      const weatherResults = await Promise.all(weatherLocations.map(async function (location) {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true&timezone=auto`;
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`Open-Meteo returned ${response.status}`);
        }

        const data = await response.json();
        return {
          name: location.name,
          state: location.state,
          description: location.description,
          image: location.image,
          temperature: data.current_weather.temperature,
          wind: data.current_weather.windspeed,
          code: data.current_weather.weathercode,
          time: data.current_weather.time,
          note: "Live"
        };
      }));

      renderWeather(weatherResults, false);
      $("#weather-status").text("Live weather loaded successfully.");
    } catch (error) {
      renderWeather(fallbackWeather, true);
      $("#weather-status").text("We could not load the latest weather information. Please try again.");
    } finally {
      $("#refresh-weather").prop("disabled", false).removeClass("is-loading");
    }
  }

  function renderWeather(weatherItems, isFallback) {
    $("#weather-grid").html(weatherItems.map(function (item, index) {
      const location = weatherLocations.find(function (place) {
        return place.name === item.name;
      }) || {};
      const condition = getWeatherCondition(item.code);
      return `
        <article class="weather-card ${isFallback ? "fallback" : ""} reveal">
          <img src="${item.image || location.image}" alt="${item.name} city or landscape view" loading="lazy" />
          <div class="weather-content">
            <span>${item.note}</span>
            <h3>${item.name}</h3>
            <p class="meta">${item.state || location.state}</p>
            <p>${item.description || location.description}</p>
            <p class="temperature">${item.temperature}C</p>
            <p>${condition.icon} - ${condition.label}</p>
            <p>Wind: ${item.wind} km/h</p>
            ${item.time ? `<small>Updated: ${formatWeatherTime(item.time)}</small>` : "<small>Approximate display only</small>"}
          </div>
        </article>
      `;
    }).join(""));

    revealOnScroll();
  }

  function getWeatherCondition(code) {
    if ([0].includes(code)) return { label: "Clear sky", icon: "Sun" };
    if ([1, 2, 3].includes(code)) return { label: "Partly cloudy", icon: "Cloud" };
    if ([45, 48].includes(code)) return { label: "Fog", icon: "Mist" };
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return { label: "Rain likely", icon: "Rain" };
    if ([95, 96, 99].includes(code)) return { label: "Thunderstorm", icon: "Storm" };
    return { label: "Current conditions", icon: "Weather" };
  }

  function formatWeatherTime(value) {
    return new Date(value).toLocaleString("en-MY", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  }

  function renderQuiz() {
    const bestScore = Number(localStorage.getItem(storageKeys.bestScore)) || 0;

    if (quizState.index >= quizQuestions.length) {
      const finalScore = quizState.score;
      if (finalScore > bestScore) {
        localStorage.setItem(storageKeys.bestScore, String(finalScore));
      }

      $("#quiz-card").html(`
        <h3>Quiz Complete</h3>
        <p class="score-text">Your score: ${finalScore} / ${quizQuestions.length}</p>
        <p>Best score on this device: ${Math.max(finalScore, bestScore)} / ${quizQuestions.length}</p>
        <button class="button primary" type="button" id="restart-quiz">Restart Quiz</button>
      `);
      return;
    }

    const currentQuestion = quizQuestions[quizState.index];
    $("#quiz-card").html(`
      <div class="quiz-progress">
        <span>Question ${quizState.index + 1} of ${quizQuestions.length}</span>
        <span>Session score: ${quizState.score}</span>
        <span>Best: ${bestScore}</span>
      </div>
      <h3>${currentQuestion.question}</h3>
      <div class="quiz-options" role="group" aria-label="Answer choices">
        ${currentQuestion.options.map(function (option) {
          return `<button class="quiz-option" type="button" data-answer="${option}">${option}</button>`;
        }).join("")}
      </div>
      <p id="quiz-feedback" role="status" aria-live="polite"></p>
    `);
  }

  function checkQuizAnswer(answer) {
    if (quizState.answered) return;

    const currentQuestion = quizQuestions[quizState.index];
    const isCorrect = answer === currentQuestion.answer;

    quizState.answered = true;
    if (isCorrect) quizState.score += 1;

    $(".quiz-option").each(function () {
      const option = $(this).data("answer");
      if (option === currentQuestion.answer) {
        $(this).addClass("correct");
      } else if (option === answer) {
        $(this).addClass("incorrect");
      }
      $(this).prop("disabled", true);
    });

    $("#quiz-feedback").html(`
      ${isCorrect ? "Correct." : `Not quite. Correct answer: ${currentQuestion.answer}.`}
      <button class="button secondary compact" type="button" id="next-question">Next</button>
    `);

    saveQuizState();
  }

  function bindEvents() {
    $(window).on("scroll", function () {
      $(".site-header").toggleClass("is-scrolled", window.scrollY > 12);
    });

    $(".nav-toggle").on("click", function () {
      const expanded = $(this).attr("aria-expanded") === "true";
      $(this).attr("aria-expanded", String(!expanded));
      $("#primary-menu").toggleClass("is-open");
    });

    $(".nav-link, .quick-card, .brand, .button[href], .nav-cta").on("click", function () {
      $(".nav-toggle").attr("aria-expanded", "false");
      $("#primary-menu").removeClass("is-open");
    });

    $(".theme-toggle").on("click", function () {
      const currentTheme = $("body").attr("data-theme") || "light";
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      $("body").attr("data-theme", nextTheme);
      localStorage.setItem(storageKeys.theme, nextTheme);
      updateThemeButton(nextTheme);
    });

    $("#culture-search").on("input", function () {
      renderCultures($(this).val());
    });

    $(".clear-search").on("click", function () {
      $("#culture-search").val("");
      renderCultures();
      $("#culture-search").trigger("focus");
    });

    $(".culture-filter-bar").on("click", ".chip", function () {
      activeCultureFilter = $(this).data("culture-filter");
      $(".culture-filter-bar .chip").removeClass("active");
      $(this).addClass("active");
      renderCultures($("#culture-search").val());
    });

    $(".filter-bar").not(".culture-filter-bar").on("click", ".chip", function () {
      activeFestivalFilter = $(this).data("festival-filter");
      $(".filter-bar").not(".culture-filter-bar").find(".chip").removeClass("active");
      $(this).addClass("active");
      renderFestivals();
    });

    $(".tab-list").on("click", ".tab-button", function () {
      activeCategoryFilter = $(this).data("category-filter");
      $(".tab-button").removeClass("active").attr("aria-selected", "false");
      $(this).addClass("active").attr("aria-selected", "true");
      renderFoodClothing();
    });

    $("#group-filter").on("change", renderFoodClothing);
    $("#refresh-weather").on("click", fetchWeather);

    $("#culture-grid").on("click", ".favorite-group", function () {
      const id = $(this).data("id");
      favoriteGroups = toggleFavorite(favoriteGroups, id);
      saveArray(storageKeys.favoriteGroups, favoriteGroups);
      renderCultures($("#culture-search").val());
    });

    $("#culture-grid").on("click", ".learn-more", function () {
      const group = culturalGroups.find(function (item) {
        return item.id === $(this).data("group-id");
      }.bind(this));
      if (group) openModal(renderGroupModal(group));
    });

    $("#festival-grid").on("click", ".favorite-festival", function () {
      const id = $(this).data("id");
      favoriteFestivals = toggleFavorite(favoriteFestivals, id);
      saveArray(storageKeys.favoriteFestivals, favoriteFestivals);
      renderFestivals();
    });

    $("#festival-grid").on("click", ".read-more-festival", function () {
      const festival = festivals.find(function (item) {
        return item.id === $(this).data("festival-id");
      }.bind(this));
      if (festival) openModal(renderFestivalModal(festival));
    });

    $("[data-close-modal]").on("click", closeModal);
    $(document).on("keydown", function (event) {
      if (event.key === "Escape" && $("#info-modal").hasClass("is-open")) closeModal();
    });

    $(".back-to-top").on("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    $("#quiz-card").on("click", ".quiz-option", function () {
      checkQuizAnswer($(this).data("answer"));
    });

    $("#quiz-card").on("click", "#next-question", function () {
      quizState.index += 1;
      quizState.answered = false;
      saveQuizState();
      renderQuiz();
    });

    $("#quiz-card").on("click", "#restart-quiz", function () {
      quizState = { index: 0, score: 0, answered: false };
      saveQuizState();
      renderQuiz();
    });

    $("#feedback-form").on("submit", validateFeedbackForm);

    $(window).on("beforeunload", function () {
      sessionStorage.setItem(storageKeys.scrollPosition, String(window.scrollY));
    });
  }

  function renderGroupModal(group) {
    return `
      <p class="eyebrow">Cultural group details</p>
      <h2 id="modal-title">${group.name}</h2>
      <p>${group.intro}</p>
      <dl class="fact-list modal-facts">
        <div><dt>Region</dt><dd>${group.region}</dd></div>
        <div><dt>Language</dt><dd>${group.language}</dd></div>
        <div><dt>Traditional attire</dt><dd>${group.attire}</dd></div>
        <div><dt>Food examples</dt><dd>${group.food}</dd></div>
      </dl>
      <h3>Traditions</h3>
      <ul>${group.traditions.map(function (tradition) {
        return `<li>${tradition}</li>`;
      }).join("")}</ul>
    `;
  }

  function renderFestivalModal(festival) {
    return `
      <p class="eyebrow">Festival details</p>
      <h2 id="modal-title">${festival.name}</h2>
      <p class="badge">${festival.group}</p>
      <p>${festival.description}</p>
      <p><strong>Typical time:</strong> ${festival.season}</p>
      <p><strong>Cultural significance:</strong> ${festival.significance}</p>
    `;
  }

  function openModal(content) {
    lastFocusedElement = document.activeElement;
    $("#modal-content").html(content);
    $("#info-modal").addClass("is-open").attr("aria-hidden", "false");
    $(".modal-panel").trigger("focus");
    $("body").addClass("no-scroll");
  }

  function closeModal() {
    $("#info-modal").removeClass("is-open").attr("aria-hidden", "true");
    $("body").removeClass("no-scroll");
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  function toggleFavorite(list, id) {
    return list.includes(id) ? list.filter(function (item) {
      return item !== id;
    }) : list.concat(id);
  }

  function validateFeedbackForm(event) {
    event.preventDefault();

    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const rating = $("#rating").val();
    const message = $("#message").val().trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let isValid = true;

    $(".error-message").text("");
    $(".form-field").removeClass("has-error");

    if (name.length < 2) {
      $("#name-error").text("Please enter at least 2 characters.");
      $("#name").closest(".form-field").addClass("has-error");
      isValid = false;
    }

    if (!emailPattern.test(email)) {
      $("#email-error").text("Please enter a valid email address.");
      $("#email").closest(".form-field").addClass("has-error");
      isValid = false;
    }

    if (!rating) {
      $("#rating-error").text("Please choose a rating.");
      $("#rating").closest(".form-field").addClass("has-error");
      isValid = false;
    }

    if (message.length < 10) {
      $("#message-error").text("Please enter at least 10 characters.");
      $("#message").closest(".form-field").addClass("has-error");
      isValid = false;
    }

    if (!isValid) {
      $("#form-status").text("Please correct the highlighted fields.");
      return;
    }

    $("#feedback-form button[type='submit']").prop("disabled", true).text("Submitting...");
    window.setTimeout(function () {
      $("#form-status").text("Thank you. Your feedback passed client-side validation.");
      $("#feedback-form")[0].reset();
      $("#feedback-form button[type='submit']").prop("disabled", false).text("Submit Feedback");
    }, 450);
  }

  function observeSections() {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        const sectionId = entry.target.id;
        sessionStorage.setItem(storageKeys.lastSection, sectionId);
        $(".nav-link").removeClass("active");
        $(`.nav-link[href="#${sectionId}"]`).addClass("active");
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 });

    document.querySelectorAll(".observe-section").forEach(function (section) {
      observer.observe(section);
    });
  }

  function revealOnScroll() {
    const revealItems = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!revealItems.length) return;

    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  function restoreScrollPosition() {
    const savedPosition = Number(sessionStorage.getItem(storageKeys.scrollPosition));
    if (savedPosition > 0) {
      window.setTimeout(function () {
        window.scrollTo({ top: savedPosition, behavior: "auto" });
      }, 150);
    }
  }
});
