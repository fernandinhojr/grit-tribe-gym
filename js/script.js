
document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // WODS DO DIA
  // ==========================================

  const dailyWods = [
    {
      title: "THE ENGINE",
      description: "Um treino de corpo inteiro para trabalhar a resistência e a coordenação.",
      format: "AMRAP",
      duration: "12 MIN",
      level: "INICIANTE",
      instructions: "Completa os exercícios com movimentos controlados. Mantém uma técnica correta e descansa sempre que necessário.",
      extra: "Antes de começar, faz um aquecimento adequado. Adapta os movimentos à tua capacidade e pede orientação a um profissional se tiveres dúvidas.",
      exercises: ["10 Air Squats", "8 Push-ups adaptados", "10 Sit-ups"],
    },
    {
      title: "LOWER POWER",
      description: "Um treino focado no controlo e movimento da parte inferior do corpo.",
      format: "FOR TIME",
      duration: "15 MIN",
      level: "INICIANTE",
      instructions: "Executa os movimentos com calma, mantendo o equilíbrio e a postura.",
      extra: "Utiliza uma amplitude de movimento confortável. Não sacrifiques a técnica para terminar mais depressa.",
      exercises: ["12 Squats", "12 Glute Bridges", "8 Reverse Lunges"],
    },
    {
      title: "CORE CONTROL",
      description: "Trabalha a estabilidade e o controlo do tronco.",
      format: "EMOM",
      duration: "10 MIN",
      level: "INICIANTE",
      instructions: "Concentra-te na respiração e mantém os movimentos controlados.",
      extra: "Se sentires desconforto, interrompe o exercício. Podes reduzir o tempo ou escolher uma versão mais simples.",
      exercises: ["20 segundos Plank", "10 Dead Bugs", "10 Bird Dogs"],
    },
    {
      title: "UPPER BODY",
      description: "Um treino de movimentos simples para trabalhar a parte superior do corpo.",
      format: "AMRAP",
      duration: "10 MIN",
      level: "INICIANTE",
      instructions: "Mantém uma postura estável e executa cada repetição com controlo.",
      extra: "Podes realizar flexões apoiando os joelhos no chão. Dá prioridade à execução correta.",
      exercises: ["8 Push-ups adaptados", "20 Arm Circles", "20 segundos Plank"],
    },
    {
      title: "CARDIO MIX",
      description: "Uma combinação de movimentos para trabalhar a resistência cardiovascular.",
      format: "FOR TIME",
      duration: "15 MIN",
      level: "INICIANTE",
      instructions: "Escolhe um ritmo confortável e mantém uma respiração regular.",
      extra: "Podes substituir saltos por movimentos sem impacto. Faz pausas sempre que precisares.",
      exercises: ["20 Jumping Jacks", "30 segundos March in Place", "10 Step-ups"],
    },
    {
      title: "FULL BODY",
      description: "Uma combinação de exercícios para movimentar o corpo todo.",
      format: "AMRAP",
      duration: "12 MIN",
      level: "INICIANTE",
      instructions: "Executa os movimentos com boa técnica e respeita os teus limites.",
      extra: "A qualidade do movimento é mais importante do que a velocidade. Adapta o treino ao teu nível.",
      exercises: ["10 Air Squats", "8 Push-ups adaptados", "12 Glute Bridges"],
    },
    {
      title: "RECOVERY FLOW",
      description: "Uma sessão tranquila dedicada à mobilidade e recuperação.",
      format: "MOBILITY",
      duration: "10 MIN",
      level: "TODOS",
      instructions: "Move-te de forma suave e sem forçar as articulações.",
      extra: "A mobilidade deve ser confortável. Não forces alongamentos nem movimentos que provoquem dor.",
      exercises: ["2 minutos Shoulder Mobility", "2 minutos Hip Mobility", "5 minutos de caminhada leve"],
    },
  ];

  const wodTitle = document.getElementById("wodTitle");
  const wodDescription = document.getElementById("wodDescription");
  const wodDay = document.getElementById("wodDay");
  const wodFormat = document.getElementById("wodFormat");
  const wodDuration = document.getElementById("wodDuration");
  const wodLevel = document.getElementById("wodLevel");
  const wodExercises = document.getElementById("wodExercises");
  const wodInstructions = document.getElementById("wodInstructions");
  const wodButton = document.getElementById("wodButton");
  const wodExtra = document.getElementById("wodExtra");
  const wodExtraText = document.getElementById("wodExtraText");
  const completeWodButton = document.getElementById("completeWodButton");
  const wodCompletionFeedback = document.getElementById("wodCompletionFeedback");

  const today = new Date();
  const todayIndex = today.getDay();
  const currentWod = dailyWods[todayIndex];

  if (wodTitle) {
    wodTitle.textContent = currentWod.title;
    wodDescription.textContent = currentWod.description;

    wodDay.textContent = today.toLocaleDateString("pt-PT", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });

    wodFormat.textContent = currentWod.format;
    wodDuration.textContent = currentWod.duration;
    wodLevel.textContent = currentWod.level;
    wodInstructions.textContent = currentWod.instructions;
    wodExtraText.textContent = currentWod.extra;

    wodExercises.innerHTML = currentWod.exercises
      .map((exercise) => `<div class="wod-exercise">${exercise}</div>`)
      .join("");
  }

  // ==========================================
  // REGISTO DE PROGRESSO
  // ==========================================

  const STORAGE_KEY = "gritTribeWorkouts";
  const WEEKLY_GOAL = 7;

  const totalWorkouts = document.getElementById("totalWorkouts");
  const weeklyWorkouts = document.getElementById("weeklyWorkouts");
  const weeklyPercentage = document.getElementById("weeklyPercentage");
  const progressBarFill = document.getElementById("progressBarFill");
  const weeklyMessage = document.getElementById("weeklyMessage");
  const workoutType = document.getElementById("workoutType");
  const addWorkoutButton = document.getElementById("addWorkoutButton");
  const workoutFeedback = document.getElementById("workoutFeedback");
  const workoutHistory = document.getElementById("workoutHistory");
  const wodHistoryList = document.getElementById("wodHistoryList");

  function getWorkouts() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function saveWorkouts(workouts) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
  }

  function isThisWeek(dateString) {
    const date = new Date(dateString);
    const now = new Date();

    const startOfWeek = new Date(now);
    const day = (now.getDay() + 6) % 7;

    startOfWeek.setDate(now.getDate() - day);
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 7);

    return date >= startOfWeek && date < endOfWeek;
  }

  function updateProgress() {
    const workouts = getWorkouts();

    const weekly = workouts.filter((workout) => isThisWeek(workout.date));

    const percentage = Math.min(
      Math.round((weekly.length / WEEKLY_GOAL) * 100),
      100
    );

    if (totalWorkouts) {
      totalWorkouts.textContent = workouts.length;
    }

    if (weeklyWorkouts) {
      weeklyWorkouts.textContent = weekly.length;
    }

    if (weeklyPercentage) {
      weeklyPercentage.textContent = `${percentage}%`;
    }

    if (progressBarFill) {
      progressBarFill.style.width = `${percentage}%`;
    }

    if (weeklyMessage) {
      if (weekly.length === 0) {
        weeklyMessage.textContent = "Regista o teu primeiro treino!";
      } else if (weekly.length < WEEKLY_GOAL) {
        weeklyMessage.textContent = "Continua a acompanhar a tua evolução!";
      } else {
        weeklyMessage.textContent = "Objetivo semanal atingido!";
      }
    }

    // Histórico geral de treinos

    if (workoutHistory) {
      workoutHistory.innerHTML = "";

      if (workouts.length === 0) {
        workoutHistory.innerHTML =
          '<p class="empty-history">Ainda não tens treinos registados.</p>';
      } else {
        const sortedWorkouts = [...workouts].sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );

        sortedWorkouts.forEach((workout) => {
          const item = document.createElement("div");
          item.className = "workout-history-item";

          const date = new Date(workout.date).toLocaleDateString("pt-PT");

          const name = document.createElement("span");
          name.textContent = workout.type;

          const dateElement = document.createElement("small");
          dateElement.textContent = date;

          const deleteButton = document.createElement("button");
          deleteButton.type = "button";
          deleteButton.className = "delete-workout";
          deleteButton.textContent = "×";
          deleteButton.setAttribute("aria-label", "Eliminar treino");

          deleteButton.addEventListener("click", () => {
            const updatedWorkouts = getWorkouts().filter(
              (entry) => entry.id !== workout.id
            );

            saveWorkouts(updatedWorkouts);
            updateProgress();
            updateWodButton();
          });

          item.append(name, dateElement, deleteButton);
          workoutHistory.appendChild(item);
        });
      }
    }

    // Histórico dos WODs realmente concluídos

    if (wodHistoryList) {
      wodHistoryList.innerHTML = "";

      const completedWods = workouts
        .filter((workout) => workout.wod)
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 7);

      if (completedWods.length === 0) {
        wodHistoryList.innerHTML =
          '<p class="empty-history">Ainda não realizaste nenhum WOD.</p>';
      } else {
        completedWods.forEach((workout) => {
          const item = document.createElement("article");
          item.className = "history-item";

          const date = new Date(workout.date).toLocaleDateString("pt-PT", {
            day: "numeric",
            month: "short",
            year: "numeric",
          });

          const dateElement = document.createElement("div");
          dateElement.className = "history-date";
          dateElement.textContent = date;

          const info = document.createElement("div");
          info.className = "history-info";

          const title = document.createElement("h3");
          title.textContent = workout.wod;

          const description = document.createElement("p");
          description.textContent = "WOD CONCLUÍDO";

          info.append(title, description);
          item.append(dateElement, info);
          wodHistoryList.appendChild(item);
        });
      }
    }
  }

  function updateWodButton() {
    if (!completeWodButton) return;

    const todayDate = new Date().toDateString();

    const alreadyCompleted = getWorkouts().some(
      (workout) =>
        workout.wod === currentWod.title &&
        new Date(workout.date).toDateString() === todayDate
    );

    completeWodButton.disabled = alreadyCompleted;
    completeWodButton.textContent = alreadyCompleted
      ? "WOD CONCLUÍDO"
      : "MARCAR COMO CONCLUÍDO";
  }

  // Botão para concluir o WOD diário

  if (completeWodButton) {
    completeWodButton.addEventListener("click", () => {
      const workouts = getWorkouts();
      const todayDate = new Date().toDateString();

      const alreadyCompleted = workouts.some(
        (workout) =>
          workout.wod === currentWod.title &&
          new Date(workout.date).toDateString() === todayDate
      );

      if (alreadyCompleted) {
        if (wodCompletionFeedback) {
          wodCompletionFeedback.textContent =
            "Já marcaste este WOD como concluído hoje!";
        }
        updateWodButton();
        return;
      }

      workouts.push({
        id: Date.now(),
        type: "WOD",
        wod: currentWod.title,
        date: new Date().toISOString(),
      });

      saveWorkouts(workouts);
      updateProgress();
      updateWodButton();

      if (wodCompletionFeedback) {
        wodCompletionFeedback.textContent =
          "WOD marcado como concluído com sucesso!";
      }
    });
  }

  // Botão antigo de registo de treino

  if (addWorkoutButton) {
    addWorkoutButton.addEventListener("click", () => {
      if (!workoutType || !workoutType.value) return;

      const workouts = getWorkouts();

      workouts.push({
        id: Date.now(),
        type: workoutType.value,
        date: new Date().toISOString(),
      });

      saveWorkouts(workouts);

      if (workoutFeedback) {
        workoutFeedback.textContent = "Treino registado com sucesso!";
      }

      updateProgress();
    });
  }

  // Mostrar detalhes adicionais do WOD

  if (wodButton && wodExtra) {
    wodButton.addEventListener("click", () => {
      const isHidden = wodExtra.hidden;

      wodExtra.hidden = !isHidden;
      wodButton.textContent = isHidden
        ? "ESCONDER DETALHES"
        : "VER MAIS DETALHES";
    });
  }

  updateProgress();
  updateWodButton();

  // ==========================================
  // PESQUISA DE EXERCÍCIOS
  // ==========================================

  const exerciseSearch = document.getElementById("exerciseSearch");
  const exerciseCards = document.querySelectorAll(".exercise-card");
  const noExercises = document.getElementById("noExercises");

  if (exerciseSearch) {
    exerciseSearch.addEventListener("input", () => {
      const searchText = exerciseSearch.value.toLowerCase().trim();
      let visibleCount = 0;

      exerciseCards.forEach((card) => {
        const cardText = card.textContent.toLowerCase();
        const category = card.dataset.category || "";

        const matches =
          cardText.includes(searchText) || category.includes(searchText);

        card.style.display = matches ? "" : "none";

        if (matches) visibleCount++;
      });

      if (noExercises) {
        noExercises.hidden = visibleCount !== 0;
      }
    });
  }

  // ==========================================
  // MODAL DE PRODUTOS
  // ==========================================

  const productModal = document.getElementById("productModal");
  const closeModal = document.getElementById("closeModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalPrice = document.getElementById("modalPrice");

  const products = {
    tshirt: {
      title: "GRIT TRIBE T-SHIRT",
      description: "T-shirt de treino com estilo GRIT TRIBE.",
      price: "24,99 €",
    },
    shorts: {
      title: "TRAINING SHORTS",
      description: "Calções pensados para acompanhar os teus movimentos.",
      price: "29,99 €",
    },
    accessories: {
      title: "TRAINING ACCESSORIES",
      description: "Acessórios para complementar o teu equipamento.",
      price: "14,99 €",
    },
  };

  function closeProductModal() {
    if (!productModal) return;

    productModal.classList.remove("active");
    productModal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".product-button").forEach((button) => {
    button.addEventListener("click", () => {
      const product = products[button.dataset.product];

      if (!product || !productModal) return;

      modalTitle.textContent = product.title;
      modalDescription.textContent = product.description;
      modalPrice.textContent = product.price;

      productModal.classList.add("active");
      productModal.setAttribute("aria-hidden", "false");
    });
  });

  if (closeModal) {
    closeModal.addEventListener("click", closeProductModal);
  }

  if (productModal) {
    productModal.addEventListener("click", (event) => {
      if (event.target === productModal) closeProductModal();
    });
  }

  // ==========================================
  // MODAL DE RECEITAS
  // ==========================================

  const recipeModal = document.getElementById("recipeModal");
  const closeRecipeModal = document.getElementById("closeRecipeModal");
  const recipeCategory = document.getElementById("recipeCategory");
  const recipeTitle = document.getElementById("recipeTitle");
  const recipeDescription = document.getElementById("recipeDescription");
  const recipeIngredients = document.getElementById("recipeIngredients");
  const recipeSteps = document.getElementById("recipeSteps");
  const recipeTime = document.getElementById("recipeTime");

  const recipes = {
    breakfast: {
      category: "PEQUENO-ALMOÇO",
      title: "TAÇA DE IOGURTE E AVEIA",
      description: "Uma opção simples e versátil para começar o dia.",
      ingredients: ["Iogurte natural", "Aveia", "Uma banana", "Fruta à escolha", "Canela (opcional)"],
      steps: ["Coloca o iogurte numa taça.", "Adiciona a aveia e a fruta.", "Mistura e acrescenta canela, se quiseres."],
      time: "PREPARAÇÃO: 5 MIN",
    },
    lunch: {
      category: "ALMOÇO",
      title: "FRANGO COM ARROZ E LEGUMES",
      description: "Uma refeição variada e fácil de preparar.",
      ingredients: ["Frango", "Arroz", "Legumes variados", "Azeite", "Temperos a gosto"],
      steps: ["Prepara o arroz.", "Cozinha o frango com os temperos.", "Salteia ou coze os legumes.", "Serve tudo junto."],
      time: "PREPARAÇÃO: 25 MIN",
    },
    snack: {
      category: "LANCHE",
      title: "TOSTA COM BANANA",
      description: "Uma ideia prática para uma pausa durante o dia.",
      ingredients: ["Pão", "Uma banana", "Manteiga de amendoim (opcional)", "Canela (opcional)"],
      steps: ["Tosta o pão.", "Corta a banana em rodelas.", "Coloca a banana sobre o pão.", "Acrescenta os ingredientes opcionais."],
      time: "PREPARAÇÃO: 5 MIN",
    },
    dinner: {
      category: "JANTAR",
      title: "OMELETE COM LEGUMES",
      description: "Uma refeição simples que podes adaptar ao teu gosto.",
      ingredients: ["Ovos", "Tomate", "Espinafres", "Cebola", "Azeite"],
      steps: ["Lava e corta os legumes.", "Bate os ovos numa taça.", "Cozinha os legumes numa frigideira.", "Adiciona os ovos e cozinha bem."],
      time: "PREPARAÇÃO: 10 MIN",
    },
  };

  function closeRecipe() {
    if (!recipeModal) return;

    recipeModal.classList.remove("active");
    recipeModal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".meal-button").forEach((button) => {
    button.addEventListener("click", () => {
      const recipe = recipes[button.dataset.recipe];

      if (!recipe || !recipeModal) return;

      recipeCategory.textContent = recipe.category;
      recipeTitle.textContent = recipe.title;
      recipeDescription.textContent = recipe.description;
      recipeTime.textContent = recipe.time;

      recipeIngredients.innerHTML = "";
      recipeSteps.innerHTML = "";

      recipe.ingredients.forEach((ingredient) => {
        const li = document.createElement("li");
        li.textContent = ingredient;
        recipeIngredients.appendChild(li);
      });

      recipe.steps.forEach((step) => {
        const li = document.createElement("li");
        li.textContent = step;
        recipeSteps.appendChild(li);
      });

      recipeModal.classList.add("active");
      recipeModal.setAttribute("aria-hidden", "false");
    });
  });

  if (closeRecipeModal) {
    closeRecipeModal.addEventListener("click", closeRecipe);
  }

  if (recipeModal) {
    recipeModal.addEventListener("click", (event) => {
      if (event.target === recipeModal) closeRecipe();
    });
  }

  // Fechar janelas com Escape

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProductModal();
      closeRecipe();
    }
  });

  // ==========================================
  // MENU MOBILE
  // ==========================================

  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.querySelector(".navigation");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("active");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ==========================================
  // ANIMAÇÕES AO FAZER SCROLL
  // ==========================================

  const revealElements = document.querySelectorAll(
    ".section-heading, .training-card, .exercise-card, .meal-card, .store-card, .about-content, .testimonial-card"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  }

  // ==========================================
  // BOTÃO VOLTAR AO TOPO
  // ==========================================

  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("show", window.scrollY > 400);
    });

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ==========================================
  // ANO AUTOMÁTICO NO FOOTER
  // ==========================================

  const footerCopyright = document.getElementById("footerCopyright");

  if (footerCopyright) {
    footerCopyright.textContent = new Date().getFullYear();
  }

  console.log("GRIT TRIBE GYM carregado com sucesso!");
});
