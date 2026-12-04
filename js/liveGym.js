/**
 * IronCoach Pro - Live Gym Workout Tracker & Audio Rest Timer
 * وضع التدريب النشط في الجيم، تسجيل الأوزان، مؤقت الراحة الصوتي التفاعلي، واستبدال التمارين البديلة
 */

const IronLiveGym = {
    currentWorkout: null,
    activeExerciseIndex: 0,
    timerInterval: null,
    timerSecondsRemaining: 0,
    timerTotalSeconds: 60,

    // حفظ مسودة الجلسة النشطة مرتبطة بمعرف المتدرب لمنع تداخل البيانات
    saveDraftSession() {
        if (this.currentWorkout) {
            try {
                const user = IronAuth.getCurrentUser();
                sessionStorage.setItem("iron_active_workout", JSON.stringify({
                    version: 2,
                    traineeId: user && user.id ? user.id : null,
                    workout: this.currentWorkout,
                    activeExerciseIndex: this.activeExerciseIndex
                }));
            } catch (e) {}
        } else {
            sessionStorage.removeItem("iron_active_workout");
        }
    },

    // بدء جلسة تمرين لبرنامج ويوم معين
    startWorkoutSession(programId, dayId) {
        const program = getProgramById(programId);
        if (!program) return false;

        const day = program.days.find(d => d.dayId === dayId);
        if (!day) return false;

        const user = IronAuth.getCurrentUser();
        const currentTraineeId = user && user.id ? user.id : null;
        const isGymCardioDay = Boolean(day.isCardioDay) && programId !== "prog_home";
        const recCardioMin = Math.max(0, parseInt(day.recommendedCardioMinutes) || 0);

        // التحقق مما إذا كان هناك تمرين نشط محفوظ لنفس اليوم ونفس المتدرب فقط
        try {
            const savedRaw = sessionStorage.getItem("iron_active_workout");
            if (savedRaw) {
                const parsed = JSON.parse(savedRaw);
                if (parsed.version === 2 && parsed.traineeId === currentTraineeId && parsed.workout && parsed.workout.programId === programId && parsed.workout.dayId === dayId) {
                    this.currentWorkout = parsed.workout;
                    if (typeof this.currentWorkout.isCardioDay === "undefined") {
                        this.currentWorkout.isCardioDay = Boolean(day.isCardioDay);
                        this.currentWorkout.recommendedCardioMinutes = recCardioMin;
                        this.currentWorkout.dayTitleAr = day.titleAr || day.title;
                        this.currentWorkout.targetMusclesAr = day.targetMusclesAr || day.targetMuscles;
                    }
                    this.currentWorkout.cardio = this.normalizeCardioState(this.currentWorkout.cardio);
                    this.activeExerciseIndex = parsed.activeExerciseIndex || 0;
                    this.renderLiveGymModal();
                    return true;
                }
            }
        } catch (e) {}

        // تجهيز بيانات الجلسة مع حفظ الجولات مطابقة للتصميم المعتمد
        this.currentWorkout = {
            programId,
            programName: program.nameEn || program.nameAr,
            dayId,
            dayTitle: day.title,
            dayTitleAr: day.titleAr || day.title,
            isCardioDay: Boolean(day.isCardioDay),
            recommendedCardioMinutes: recCardioMin,
            targetMuscles: day.targetMuscles,
            targetMusclesAr: day.targetMusclesAr || day.targetMuscles,
            startedAt: new Date().toISOString(),
            cardio: isGymCardioDay
                ? this.createDefaultCardioState(["treadmill", "cycle"], recCardioMin || 40)
                : this.createDefaultCardioState(["treadmill"], 0),
            exercises: day.exercises.map(item => {
                const exDetails = getExerciseById(item.exerciseId);
                const setsData = [];
                for (let i = 1; i <= item.sets; i++) {
                    setsData.push({
                        setNumber: i,
                        targetReps: item.reps,
                        weight: "",
                        actualReps: "",
                        completed: false
                    });
                }
                return {
                    exerciseId: item.exerciseId,
                    displayNameEn: item.displayNameEn || (exDetails ? exDetails.nameEn : item.exerciseId),
                    pair: item.pair || "",
                    details: exDetails,
                    setsTarget: item.sets,
                    repsTarget: item.reps,
                    restSec: item.restSec || 60,
                    sets: setsData
                };
            })
        };

        this.activeExerciseIndex = 0;
        this.saveDraftSession();
        this.renderLiveGymModal();
        return true;
    },

    // تشغيل تنبيه صوتي عبر Web Audio API بدون الحاجة لتحميل ملفات صوتية
    playTimerBeep() {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            
            const playTone = (freq, start, duration) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
                gain.gain.setValueAtTime(0.15, ctx.currentTime + start);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(ctx.currentTime + start);
                osc.stop(ctx.currentTime + start + duration);
            };

            playTone(587.33, 0, 0.15); // D5
            playTone(880, 0.18, 0.35);  // A5
        } catch (e) {
            console.log("Audio not supported or blocked");
        }
    },

    updateTimerDOM() {
        const timerText = document.getElementById("gymTimerCountdown");
        const progressBar = document.getElementById("gymTimerProgressBar");
        const m = Math.floor(Math.max(0, this.timerSecondsRemaining) / 60);
        const s = Math.max(0, this.timerSecondsRemaining) % 60;

        if (timerText) {
            timerText.innerText = `${m}:${s < 10 ? '0' : ''}${s}`;
        }
        if (progressBar && this.timerTotalSeconds > 0) {
            const pct = Math.max(0, Math.min(100, Math.round((this.timerSecondsRemaining / this.timerTotalSeconds) * 100)));
            progressBar.style.width = `${pct}%`;
        }
    },

    // بدء مؤقت الراحة
    startRestTimer(seconds) {
        clearInterval(this.timerInterval);
        this.timerSecondsRemaining = seconds;
        this.timerTotalSeconds = seconds;

        const timerBox = document.getElementById("gymTimerBox");
        const timerText = document.getElementById("gymTimerCountdown");
        if (timerBox) timerBox.classList.remove("hidden");

        const tick = () => {
            this.updateTimerDOM();

            if (this.timerSecondsRemaining <= 0) {
                clearInterval(this.timerInterval);
                this.playTimerBeep();
                const doneTxt = typeof IronI18n !== "undefined" ? IronI18n.t("timer_done") : "انتهت الراحة! ابدأ 🔥";
                if (timerText) timerText.innerText = doneTxt;
                if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
                return;
            }
            this.timerSecondsRemaining--;
        };

        tick();
        this.timerInterval = setInterval(tick, 1000);
    },

    // تعديل وقت الراحة النشط (+15ث أو -15ث)
    adjustRestTimer(deltaSeconds) {
        this.timerSecondsRemaining = Math.max(0, this.timerSecondsRemaining + deltaSeconds);
        this.timerTotalSeconds = Math.max(this.timerTotalSeconds, this.timerSecondsRemaining);
        this.updateTimerDOM();
    },

    stopRestTimer() {
        clearInterval(this.timerInterval);
        const timerBox = document.getElementById("gymTimerBox");
        if (timerBox) timerBox.classList.add("hidden");
    },

    // وضع علامة إتمام على جولة معينة
    toggleSetComplete(exerciseIdx, setIdx) {
        if (!this.currentWorkout) return;
        const ex = this.currentWorkout.exercises[exerciseIdx];
        const s = ex.sets[setIdx];
        s.completed = !s.completed;

        if (s.completed) {
            this.startRestTimer(ex.restSec);
        }

        this.saveDraftSession();
        this.renderLiveGymModal();
    },

    // ريسيت (تصفير) جولات التمرين الحالي فقط
    resetExerciseSets(exerciseIdx) {
        if (!this.currentWorkout || !this.currentWorkout.exercises[exerciseIdx]) return;
        const ex = this.currentWorkout.exercises[exerciseIdx];
        ex.sets.forEach(s => {
            s.completed = false;
            s.weight = "";
            s.actualReps = "";
        });
        this.stopRestTimer();
        this.saveDraftSession();
        this.renderLiveGymModal();
        const isEn = typeof IronI18n !== "undefined" && IronI18n.isEn();
        const msg = typeof IronI18n !== "undefined"
            ? IronI18n.t("gym_reset_ex_toast")
            : (isEn ? "Exercise sets reset successfully 🔄" : "تم عمل ريسيت لجولات هذا التمرين بنجاح 🔄");
        showToast(msg, "success");
    },

    // ريسيت (تصفير) جميع جولات وتمارين الجلسة الحالية بالكامل
    resetAllWorkoutSets() {
        if (!this.currentWorkout) return;
        const isEn = typeof IronI18n !== "undefined" && IronI18n.isEn();
        const confirmMsg = typeof IronI18n !== "undefined"
            ? IronI18n.t("gym_reset_all_confirm")
            : (isEn ? "Reset all exercise sets and weights in this workout session?" : "هل تريد عمل ريسيت (تصفير) لجميع جولات وأوزان هذه الجلسة؟");
        if (!window.confirm(confirmMsg)) return;

        this.currentWorkout.exercises.forEach(ex => {
            ex.sets.forEach(s => {
                s.completed = false;
                s.weight = "";
                s.actualReps = "";
            });
        });
        const isGymCardioDay = Boolean(this.currentWorkout.isCardioDay) && this.currentWorkout.programId !== "prog_home";
        this.currentWorkout.cardio = isGymCardioDay
            ? this.createDefaultCardioState(["treadmill", "cycle"], this.currentWorkout.recommendedCardioMinutes || 40)
            : this.createDefaultCardioState(["treadmill"], 0);
        this.stopCardioStopwatch(false);
        this.stopRestTimer();
        this.saveDraftSession();
        this.renderLiveGymModal();
        const toastMsg = typeof IronI18n !== "undefined"
            ? IronI18n.t("gym_reset_all_toast")
            : (isEn ? "All sets in this session have been reset 🔄" : "تم عمل ريسيت لجميع جولات الجلسة بنجاح 🔄");
        showToast(toastMsg, "success");
    },

    // استبدال التمرين الحالي بتمرين بديل فوري
    swapCurrentExercise(exerciseIdx, newExerciseId) {
        if (!this.currentWorkout) return;
        const newDetails = getExerciseById(newExerciseId);
        if (!newDetails) return;

        const oldEx = this.currentWorkout.exercises[exerciseIdx];
        oldEx.exerciseId = newExerciseId;
        oldEx.displayNameEn = newDetails.nameEn;
        oldEx.details = newDetails;

        this.saveDraftSession();
        closeModal("altExercisesModal");
        this.renderLiveGymModal();
        showToast(`Swapped to: ${newDetails.nameEn}`, "success");
    },

    // فتح نافذة اختيار تمرين بديل
    openAlternativesModal(exerciseIdx) {
        const ex = this.currentWorkout.exercises[exerciseIdx];
        const alternatives = getAlternativeExercises(ex.exerciseId);
        const container = document.getElementById("altExercisesList");
        if (!container) return;

        if (alternatives.length === 0) {
            container.innerHTML = `<div class="text-center py-6 text-gray-400">No direct alternative listed. Use dumbbells or a cable machine targeting the same muscle.</div>`;
        } else {
            container.innerHTML = alternatives.map(altRaw => {
                const alt = typeof IronI18n !== "undefined" ? IronI18n.trExercise(altRaw) : altRaw;
                return `
                <div class="bg-slate-800/80 border border-slate-700/60 rounded-xl p-4 flex items-center justify-between gap-4 hover:border-emerald-500/50 transition">
                    <img src="${alt.gif}" onerror="this.onerror=null;this.src=IronApp.getExerciseFallbackSvg('${alt.muscle}')" class="w-16 h-16 rounded-lg object-cover border border-slate-700 bg-slate-950" alt="${alt.nameEn}">
                    <div class="flex-1 text-left" dir="ltr">
                        <h4 class="font-black text-white text-sm">${alt.nameEn}</h4>
                        <div class="text-xs text-emerald-400 mt-0.5">${alt.equipment}</div>
                    </div>
                    <button onclick="IronLiveGym.swapCurrentExercise(${exerciseIdx}, '${alt.id}')" class="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs rounded-lg transition shadow-lg shadow-emerald-500/20">
                        ${typeof IronI18n !== "undefined" ? IronI18n.t("gym_alt_pick") : "اختيار كبديل"}
                    </button>
                </div>
            `;
            }).join("");
        }

        openModal("altExercisesModal");
    },

    // =========================================================================
    // إدارة الكارديو المرن متعدد الأجهزة + تقسيم التوقيت + المقارنة باليوم السابق
    // =========================================================================
    cardioTimerInterval: null,
    cardioIntervals: { live: null, standalone: null },

    getCardioMachineCatalog() {
        return typeof CARDIO_MACHINES_CATALOG !== "undefined" ? CARDIO_MACHINES_CATALOG : [];
    },

    createDefaultCardioState(initialMachines = ["treadmill"], splitTotalMinutes = 0) {
        const catalog = this.getCardioMachineCatalog();
        const wanted = new Set(Array.isArray(initialMachines) ? initialMachines : [initialMachines]);
        let selectedKeys = catalog.filter(m => wanted.has(m.key)).map(m => m.key);
        if (selectedKeys.length === 0 && catalog[0]) selectedKeys = [catalog[0].key];
        const machines = {};
        catalog.forEach(m => {
            machines[m.key] = {
                selected: selectedKeys.includes(m.key),
                minutes: 0,
                note: ""
            };
        });
        const state = {
            machines,
            primaryMachineKey: selectedKeys[0] || "treadmill",
            stopwatchTargetKey: selectedKeys[0] || "treadmill",
            stopwatchRunning: false,
            stopwatchStartedMs: null,
            stopwatchAccumulatedSec: 0
        };
        if (splitTotalMinutes > 0) {
            this.applySplitToCardioState(state, splitTotalMinutes);
        }
        return state;
    },

    normalizeCardioState(raw) {
        const catalog = this.getCardioMachineCatalog();
        if (!raw || typeof raw !== "object") {
            return this.createDefaultCardioState(["treadmill"], 0);
        }
        const machines = {};
        if (!raw.machines || typeof raw.machines !== "object") {
            // ترقية مسودة الكارديو القديمة (جهاز واحد) بسلاسة إلى البنية المرنة متعددة الأجهزة
            const legacyKey = raw.machineKey || "treadmill";
            const legacyMin = Math.max(0, Math.min(240, parseInt(raw.minutes) || 0));
            const legacyNote = String(raw.speedOrNote || "").slice(0, 120);
            catalog.forEach(m => {
                const isLegacy = m.key === legacyKey;
                machines[m.key] = {
                    selected: isLegacy,
                    minutes: isLegacy ? legacyMin : 0,
                    note: isLegacy ? legacyNote : ""
                };
            });
            const fallbackKey = catalog.some(m => m.key === legacyKey) ? legacyKey : (catalog[0]?.key || "treadmill");
            if (machines[fallbackKey]) machines[fallbackKey].selected = true;
            return {
                machines,
                primaryMachineKey: fallbackKey,
                stopwatchTargetKey: fallbackKey,
                stopwatchRunning: Boolean(raw.stopwatchRunning),
                stopwatchStartedMs: raw.stopwatchStartedMs || null,
                stopwatchAccumulatedSec: Math.max(0, Number(raw.stopwatchAccumulatedSec) || 0)
            };
        }

        catalog.forEach(m => {
            const existing = raw.machines[m.key];
            machines[m.key] = {
                selected: Boolean(existing?.selected),
                minutes: Math.max(0, Math.min(240, parseInt(existing?.minutes) || 0)),
                note: String(existing?.note || "").slice(0, 120)
            };
        });
        let selectedKeys = catalog.filter(m => machines[m.key]?.selected).map(m => m.key);
        if (selectedKeys.length === 0) {
            const firstKey = catalog[0]?.key || "treadmill";
            if (!machines[firstKey]) machines[firstKey] = { selected: true, minutes: 0, note: "" };
            machines[firstKey].selected = true;
            selectedKeys = [firstKey];
        }
        const primaryKey = selectedKeys.includes(raw.primaryMachineKey) ? raw.primaryMachineKey : selectedKeys[0];
        const targetKey = selectedKeys.includes(raw.stopwatchTargetKey) ? raw.stopwatchTargetKey : primaryKey;
        return {
            machines,
            primaryMachineKey: primaryKey,
            stopwatchTargetKey: targetKey,
            stopwatchRunning: Boolean(raw.stopwatchRunning),
            stopwatchStartedMs: raw.stopwatchStartedMs || null,
            stopwatchAccumulatedSec: Math.max(0, Number(raw.stopwatchAccumulatedSec) || 0)
        };
    },

    getCardioSelectedKeys(cardioState) {
        const catalog = this.getCardioMachineCatalog();
        const machines = cardioState?.machines || {};
        return catalog.filter(m => machines[m.key]?.selected).map(m => m.key);
    },

    getCardioTotalMinutes(cardioState) {
        const machines = cardioState?.machines || {};
        return this.getCardioSelectedKeys(cardioState).reduce((sum, key) => {
            return sum + Math.max(0, parseInt(machines[key]?.minutes) || 0);
        }, 0);
    },

    applySplitToCardioState(cardioState, totalMinutes) {
        if (!cardioState) return cardioState;
        const total = Math.max(0, Math.min(240, parseInt(totalMinutes) || 0));
        const keys = this.getCardioSelectedKeys(cardioState);
        if (keys.length === 0) return cardioState;
        const base = Math.floor(total / keys.length);
        let rem = total % keys.length;
        this.getCardioMachineCatalog().forEach(m => {
            if (!cardioState.machines[m.key]) {
                cardioState.machines[m.key] = { selected: false, minutes: 0, note: "" };
            }
            if (keys.includes(m.key)) {
                const extra = rem > 0 ? 1 : 0;
                if (rem > 0) rem--;
                cardioState.machines[m.key].minutes = base + extra;
            } else {
                cardioState.machines[m.key].minutes = 0;
            }
        });
        return cardioState;
    },

    ensureCardioState() {
        if (!this.currentWorkout) return this.createDefaultCardioState(["treadmill"], 0);
        this.currentWorkout.cardio = this.normalizeCardioState(this.currentWorkout.cardio);
        return this.currentWorkout.cardio;
    },

    getScopedCardioState(scope = "live") {
        if (scope === "standalone" && typeof IronApp !== "undefined") {
            IronApp.standaloneCardioState = this.normalizeCardioState(IronApp.standaloneCardioState);
            return IronApp.standaloneCardioState;
        }
        return this.ensureCardioState();
    },

    persistScopedCardio(scope = "live") {
        if (scope === "live") {
            this.saveDraftSession();
        }
    },

    getCardioPrefix(scope = "live") {
        return scope === "standalone" ? "standaloneCardio" : "liveGymCardio";
    },

    getCardioStopwatchTotalSec(cardio) {
        if (!cardio) return 0;
        const base = Math.max(0, Number(cardio.stopwatchAccumulatedSec) || 0);
        if (cardio.stopwatchRunning && cardio.stopwatchStartedMs) {
            return base + Math.max(0, Math.floor((Date.now() - cardio.stopwatchStartedMs) / 1000));
        }
        return base;
    },

    formatDurationClock(totalSeconds) {
        const s = Math.max(0, Math.floor(Number(totalSeconds) || 0));
        const mins = Math.floor(s / 60);
        const secs = s % 60;
        return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    },

    toggleCardioMachine(machineKey, scope = "live") {
        const isEn = typeof IronI18n !== "undefined" && IronI18n.isEn();
        const state = this.getScopedCardioState(scope);
        const slot = state.machines[machineKey];
        if (!slot) return;
        const selectedKeys = this.getCardioSelectedKeys(state);

        if (slot.selected) {
            if (selectedKeys.length <= 1) {
                showToast(isEn ? "Keep at least one cardio machine selected" : "اختر جهاز كارديو واحداً على الأقل", "info");
                return;
            }
            slot.selected = false;
            slot.minutes = 0;
            const remaining = this.getCardioSelectedKeys(state);
            if (!remaining.includes(state.primaryMachineKey)) state.primaryMachineKey = remaining[0];
            if (!remaining.includes(state.stopwatchTargetKey)) state.stopwatchTargetKey = remaining[0];
        } else {
            slot.selected = true;
            state.primaryMachineKey = machineKey;
        }

        this.persistScopedCardio(scope);
        this.refreshCardioUi(scope, true);
    },

    splitCardioMinutesEqual(totalVal, scope = "live") {
        const state = this.getScopedCardioState(scope);
        const targetTotal = totalVal !== undefined && totalVal !== null && totalVal !== ""
            ? Math.max(0, Math.min(240, parseInt(totalVal) || 0))
            : this.getCardioTotalMinutes(state);
        this.applySplitToCardioState(state, targetTotal);
        this.persistScopedCardio(scope);
        this.refreshCardioUi(scope, true);
    },

    splitCardioFromCustomInput(scope = "live") {
        const prefix = this.getCardioPrefix(scope);
        const el = document.getElementById(`${prefix}CustomSplitInput`);
        const val = el ? (parseInt(el.value) || 0) : 0;
        this.splitCardioMinutesEqual(val, scope);
    },

    setCardioMachineMinutes(machineKey, minutesVal, scope = "live", fullRerender = false) {
        const state = this.getScopedCardioState(scope);
        if (!state.machines[machineKey]) return;
        state.machines[machineKey].selected = true;
        state.machines[machineKey].minutes = Math.max(0, Math.min(240, parseInt(minutesVal) || 0));
        this.persistScopedCardio(scope);
        this.refreshCardioUi(scope, fullRerender);
    },

    adjustCardioMachineMinutes(machineKey, delta, scope = "live") {
        const state = this.getScopedCardioState(scope);
        const cur = parseInt(state.machines[machineKey]?.minutes) || 0;
        this.setCardioMachineMinutes(machineKey, cur + delta, scope, true);
    },

    setCardioMachineNote(machineKey, noteVal, scope = "live") {
        const state = this.getScopedCardioState(scope);
        if (!state.machines[machineKey]) return;
        state.machines[machineKey].note = String(noteVal || "").slice(0, 120);
        this.persistScopedCardio(scope);
    },

    setCardioStopwatchTarget(machineKey, scope = "live") {
        const state = this.getScopedCardioState(scope);
        if (state.machines[machineKey]?.selected) {
            state.stopwatchTargetKey = machineKey;
        }
        this.persistScopedCardio(scope);
        this.refreshCardioUi(scope, true);
    },

    // واجهات مختصرة متوافقة مع التوقيع القديم
    selectCardioMachine(machineKey) {
        this.toggleCardioMachine(machineKey, "live");
    },

    setCardioMinutes(minutesVal) {
        const state = this.ensureCardioState();
        const key = state.stopwatchTargetKey || this.getCardioSelectedKeys(state)[0] || "treadmill";
        this.setCardioMachineMinutes(key, minutesVal, "live", false);
    },

    adjustCardioMinutes(delta) {
        const state = this.ensureCardioState();
        const key = state.stopwatchTargetKey || this.getCardioSelectedKeys(state)[0] || "treadmill";
        this.adjustCardioMachineMinutes(key, delta, "live");
    },

    setCardioNote(noteVal) {
        const state = this.ensureCardioState();
        const key = state.stopwatchTargetKey || this.getCardioSelectedKeys(state)[0] || "treadmill";
        this.setCardioMachineNote(key, noteVal, "live");
    },

    toggleCardioStopwatchScoped(scope = "live") {
        const cardio = this.getScopedCardioState(scope);
        if (cardio.stopwatchRunning) {
            cardio.stopwatchAccumulatedSec = this.getCardioStopwatchTotalSec(cardio);
            cardio.stopwatchRunning = false;
            cardio.stopwatchStartedMs = null;
            if (cardio.stopwatchAccumulatedSec >= 30) {
                const targetKey = cardio.stopwatchTargetKey || this.getCardioSelectedKeys(cardio)[0];
                const slot = cardio.machines[targetKey];
                if (slot) {
                    slot.minutes = Math.max(slot.minutes || 0, Math.max(1, Math.round(cardio.stopwatchAccumulatedSec / 60)));
                }
            }
            clearInterval(this.cardioIntervals[scope]);
            this.cardioIntervals[scope] = null;
            if (scope === "live") this.cardioTimerInterval = null;
        } else {
            cardio.stopwatchRunning = true;
            cardio.stopwatchStartedMs = Date.now();
            this.startCardioTickerScoped(scope);
        }
        this.persistScopedCardio(scope);
        this.refreshCardioUi(scope, true);
    },

    stopCardioStopwatchScoped(resetTimer = true, scope = "live") {
        clearInterval(this.cardioIntervals[scope]);
        this.cardioIntervals[scope] = null;
        if (scope === "live") {
            clearInterval(this.cardioTimerInterval);
            this.cardioTimerInterval = null;
        }
        const cardio = scope === "standalone"
            ? (typeof IronApp !== "undefined" ? IronApp.standaloneCardioState : null)
            : this.currentWorkout?.cardio;
        if (!cardio) return;
        if (cardio.stopwatchRunning) {
            cardio.stopwatchAccumulatedSec = this.getCardioStopwatchTotalSec(cardio);
            cardio.stopwatchRunning = false;
            cardio.stopwatchStartedMs = null;
        }
        if (resetTimer) {
            cardio.stopwatchAccumulatedSec = 0;
        }
        this.persistScopedCardio(scope);
        if (resetTimer) {
            this.refreshCardioUi(scope, true);
        }
    },

    startCardioTickerScoped(scope = "live") {
        clearInterval(this.cardioIntervals[scope]);
        const prefix = this.getCardioPrefix(scope);
        this.cardioIntervals[scope] = setInterval(() => {
            const cardio = scope === "standalone"
                ? (typeof IronApp !== "undefined" ? IronApp.standaloneCardioState : null)
                : this.currentWorkout?.cardio;
            if (!cardio || !cardio.stopwatchRunning) {
                clearInterval(this.cardioIntervals[scope]);
                this.cardioIntervals[scope] = null;
                if (scope === "live") this.cardioTimerInterval = null;
                return;
            }
            const totalSec = this.getCardioStopwatchTotalSec(cardio);
            const clockEl = document.getElementById(`${prefix}StopwatchText`);
            if (clockEl) clockEl.innerText = this.formatDurationClock(totalSec);

            const targetKey = cardio.stopwatchTargetKey || this.getCardioSelectedKeys(cardio)[0];
            const slot = cardio.machines?.[targetKey];
            const elapsedMin = Math.floor(totalSec / 60);
            if (slot && elapsedMin > (parseInt(slot.minutes) || 0)) {
                slot.minutes = elapsedMin;
                this.persistScopedCardio(scope);
                const minInput = document.getElementById(`${prefix}MinInput_${targetKey}`);
                if (minInput && document.activeElement !== minInput) minInput.value = String(elapsedMin);
                this.refreshCardioUi(scope, false);
            }
        }, 1000);
        if (scope === "live") {
            this.cardioTimerInterval = this.cardioIntervals.live;
        }
    },

    toggleCardioStopwatch() {
        this.toggleCardioStopwatchScoped("live");
    },

    stopCardioStopwatch(resetTimer = true) {
        this.stopCardioStopwatchScoped(resetTimer, "live");
    },

    startCardioTicker() {
        this.startCardioTickerScoped("live");
    },

    getTraineeCardioTimeline(traineeId, limit = 14) {
        if (!traineeId || typeof IronSupabase === "undefined") return [];
        const pool = [];
        const seenIds = new Set();
        const pushList = (arr) => {
            if (!Array.isArray(arr)) return;
            arr.forEach(l => {
                if (l && l.traineeId === traineeId && !seenIds.has(l.id)) {
                    seenIds.add(l.id);
                    pool.push(l);
                }
            });
        };
        pushList(IronSupabase.cache.workoutLogs);
        pushList(IronSupabase.cache.coachWorkoutLogs);

        const catalog = this.getCardioMachineCatalog();
        const entries = [];

        pool.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)).forEach(log => {
            const list = Array.isArray(log.completedExercises) ? log.completedExercises : [];
            const cardioItems = list.filter(ex => ex && (ex.isCardio || String(ex.exerciseId || "").startsWith("ex_cardio_")));
            if (cardioItems.length > 0) {
                const breakdown = cardioItems.map(item => {
                    const mKey = item.machineKey
                        || (item.exerciseId === "ex_cardio_cycle" ? "cycle" : item.exerciseId === "ex_cardio_elliptical" ? "elliptical" : "treadmill");
                    const meta = catalog.find(m => m.key === mKey) || catalog[0] || {
                        key: "treadmill", exerciseId: "ex_cardio_treadmill", nameAr: "كارديو", nameEn: "Cardio", icon: "🏃"
                    };
                    const mins = parseInt(item.durationMinutes || item.maxWeightKg) || 0;
                    return {
                        machineKey: mKey,
                        exerciseId: item.exerciseId || meta.exerciseId,
                        nameAr: meta.nameAr,
                        nameEn: meta.nameEn,
                        icon: meta.icon,
                        minutes: mins,
                        speedOrNote: item.speedOrNote || ""
                    };
                }).filter(b => b.minutes > 0);

                const totalMin = breakdown.reduce((sum, b) => sum + b.minutes, 0);
                if (totalMin > 0 && breakdown.length > 0) {
                    const first = breakdown[0];
                    const multi = breakdown.length > 1;
                    entries.push({
                        logId: log.id,
                        date: log.date,
                        dayKey: String(log.date || "").slice(0, 10),
                        machineKey: first.machineKey,
                        exerciseId: first.exerciseId,
                        machineNameAr: multi ? breakdown.map(b => b.nameAr).join(" + ") : first.nameAr,
                        machineNameEn: multi ? breakdown.map(b => b.nameEn).join(" + ") : first.nameEn,
                        machineSummaryAr: breakdown.map(b => `${b.icon} ${b.nameAr} (${b.minutes}د)`).join(" + "),
                        machineSummaryEn: breakdown.map(b => `${b.icon} ${b.nameEn} (${b.minutes}m)`).join(" + "),
                        machines: breakdown,
                        icon: multi ? breakdown.map(b => b.icon).join("") : first.icon,
                        durationMinutes: totalMin,
                        speedOrNote: breakdown.map(b => b.speedOrNote).filter(Boolean).join(" • ")
                    });
                }
            }
        });

        // ترتيب أحدث -> أقدم ثم حساب مقارنة كل يوم باليوم السابق
        const withDelta = entries.map((entry, idx) => {
            const prev = entries[idx + 1] || null;
            const deltaMinutes = prev ? entry.durationMinutes - prev.durationMinutes : null;
            return {
                ...entry,
                prevMinutes: prev ? prev.durationMinutes : null,
                deltaMinutes,
                trend: deltaMinutes === null ? "first" : deltaMinutes > 0 ? "up" : deltaMinutes < 0 ? "down" : "same"
            };
        });

        return withDelta.slice(0, limit);
    },

    getCardioComparison(traineeId, machineKey, currentMinutes) {
        const timeline = this.getTraineeCardioTimeline(traineeId, 20);
        const curMin = Math.max(0, parseInt(currentMinutes) || 0);
        const todayStr = new Date().toISOString().slice(0, 10);

        const priorDayEntry = timeline.find(e => e.dayKey !== todayStr) || timeline[0] || null;
        const sameMachinePrev = timeline.find(e => e.machineKey === machineKey && e.dayKey !== todayStr)
            || timeline.find(e => e.machineKey === machineKey)
            || null;

        if (!priorDayEntry) {
            return {
                previousMinutes: null,
                previousMachineKey: null,
                previousDate: null,
                sameMachinePrevMinutes: null,
                deltaMinutes: null,
                trend: "first"
            };
        }

        const ref = priorDayEntry;
        const delta = curMin > 0 ? (curMin - ref.durationMinutes) : null;
        return {
            previousMinutes: ref.durationMinutes,
            previousMachineKey: ref.machineKey,
            previousDate: ref.date,
            sameMachinePrevMinutes: sameMachinePrev ? sameMachinePrev.durationMinutes : null,
            deltaMinutes: delta,
            trend: delta === null ? "pending" : delta > 0 ? "up" : delta < 0 ? "down" : "same"
        };
    },

    formatCardioComparisonHtml(comp, currentMinutes, isEn) {
        const curMin = Math.max(0, parseInt(currentMinutes) || 0);
        const unit = isEn ? "min" : "دقيقة";
        if (comp.trend === "first") {
            return curMin > 0
                ? `<span class="text-sky-300 font-black">🆕 ${isEn ? `First cardio baseline logged: ${curMin} ${unit}` : `أول تسجيل كارديو (خط البداية: ${curMin} ${unit})`}</span>`
                : `<span class="text-gray-400 font-bold">${isEn ? "Select 1+ machines and split or enter minutes to set today's baseline." : "اختر جهازاً أو أكثر وقسّم الدقائق أو شغّل المؤقت لبدء تقييم تطورك اليومي."}</span>`;
        }
        if (curMin === 0) {
            return `<span class="text-sky-300 font-bold">${isEn ? `Previous session: ${comp.previousMinutes} ${unit} — Beat it today!` : `اليوم السابق: ${comp.previousMinutes} ${unit} — حاول الوصول إليها أو تجاوزها اليوم!`}</span>`;
        }
        if (comp.deltaMinutes > 0) {
            return `<span class="text-emerald-300 font-black">📈 ${isEn ? `Progress! +${comp.deltaMinutes} ${unit} vs previous day (${comp.previousMinutes} → ${curMin} ${unit})` : `تحسن ممتاز! +${comp.deltaMinutes} ${unit} عن اليوم السابق (${comp.previousMinutes} ← ${curMin} ${unit})`}</span>`;
        }
        if (comp.deltaMinutes === 0) {
            return `<span class="text-sky-300 font-black">🎯 ${isEn ? `Matched previous day (${curMin} ${unit})` : `تطابق ممتاز مع اليوم السابق (${curMin} ${unit})`}</span>`;
        }
        return `<span class="text-amber-300 font-black">📉 ${isEn ? `${Math.abs(comp.deltaMinutes)} ${unit} less than previous day (${comp.previousMinutes} → ${curMin} ${unit})` : `أقل بـ ${Math.abs(comp.deltaMinutes)} ${unit} عن اليوم السابق (${comp.previousMinutes} ← ${curMin} ${unit})`}</span>`;
    },

    buildCardioEntries(cardioState) {
        const state = this.normalizeCardioState(cardioState);
        const catalog = this.getCardioMachineCatalog();
        const entries = [];
        catalog.forEach(meta => {
            const slot = state.machines[meta.key];
            const mins = slot && slot.selected ? Math.max(0, parseInt(slot.minutes) || 0) : 0;
            if (mins > 0) {
                entries.push({
                    exerciseId: meta.exerciseId,
                    name: `Cardio: ${meta.nameEn}`,
                    isCardio: true,
                    machineKey: meta.key,
                    durationMinutes: mins,
                    speedOrNote: String(slot.note || "").trim(),
                    completedSets: 1,
                    totalSets: 1,
                    isFull: true,
                    maxWeightKg: 0
                });
            }
        });
        return entries;
    },

    buildCardioExerciseEntry(cardioState) {
        const entries = this.buildCardioEntries(cardioState);
        if (entries.length > 0) return entries[0];
        const catalog = this.getCardioMachineCatalog();
        const meta = catalog[0] || { key: "treadmill", exerciseId: "ex_cardio_treadmill", nameEn: "Treadmill" };
        return {
            exerciseId: meta.exerciseId,
            name: `Cardio: ${meta.nameEn}`,
            isCardio: true,
            machineKey: meta.key,
            durationMinutes: Math.max(1, parseInt(cardioState?.minutes) || 0),
            speedOrNote: String(cardioState?.speedOrNote || "").trim(),
            completedSets: 1,
            totalSets: 1,
            isFull: true,
            maxWeightKg: 0
        };
    },

    async logStandaloneCardio(cardioInput, legacyMinutesVal, legacyNote = "") {
        const isEn = typeof IronI18n !== "undefined" && IronI18n.isEn();
        let state;
        if (cardioInput && typeof cardioInput === "object") {
            state = this.normalizeCardioState(cardioInput);
        } else {
            const mKey = typeof cardioInput === "string" ? cardioInput : "treadmill";
            state = this.createDefaultCardioState([mKey], Math.max(0, Math.min(240, parseInt(legacyMinutesVal) || 0)));
            if (state.machines[mKey]) state.machines[mKey].note = String(legacyNote || "").slice(0, 120);
        }

        const cardioEntries = this.buildCardioEntries(state);
        const totalMin = cardioEntries.reduce((sum, e) => sum + e.durationMinutes, 0);
        if (cardioEntries.length === 0 || totalMin <= 0) {
            showToast(isEn ? "Please enter cardio duration (at least 1 min) on one or more machines" : "يرجى إدخال مدة الكارديو (دقيقة واحدة على الأقل) لجهاز واحد أو أكثر", "error");
            return false;
        }

        const user = typeof IronAuth !== "undefined" ? IronAuth.getCurrentUser() : null;
        const traineeId = user?.id || null;
        if (!traineeId) return false;

        const catalog = this.getCardioMachineCatalog();
        const comp = this.getCardioComparison(traineeId, cardioEntries[0].machineKey, totalMin);
        const summaryEn = cardioEntries.map(e => {
            const meta = catalog.find(m => m.key === e.machineKey);
            return `${meta?.nameEn || e.name} (${e.durationMinutes}m)`;
        }).join(" + ");
        const summaryAr = cardioEntries.map(e => {
            const meta = catalog.find(m => m.key === e.machineKey);
            return `${meta?.nameAr || e.name} (${e.durationMinutes}د)`;
        }).join(" + ");

        const dayTitle = cardioEntries.length === 1
            ? `CARDIO — ${(catalog.find(m => m.key === cardioEntries[0].machineKey)?.nameEn || "CARDIO").toUpperCase()} (${totalMin} MIN)`
            : `CARDIO SPLIT (${totalMin} MIN) — ${summaryEn.toUpperCase()}`;

        const entry = {
            id: "log_" + Date.now(),
            traineeId,
            date: new Date().toISOString(),
            programId: "cardio_daily",
            programName: isEn ? "Daily Cardio & Timing Evaluation" : "الكارديو والتقييم اليومي",
            dayTitle,
            completedSets: cardioEntries.length,
            totalSets: cardioEntries.length,
            totalVolumeKg: 0,
            completedExercises: cardioEntries
        };

        if (typeof IronSupabase !== "undefined" && IronSupabase.isAvailable()) {
            await IronSupabase.insertWorkoutLog(entry, user.traineeData?.authUserId || null);
        } else if (typeof IronSupabase !== "undefined") {
            IronSupabase.cache.workoutLogs.unshift(entry);
        }

        const displaySummary = isEn ? summaryEn : summaryAr;
        const evalMsg = comp.trend === "first"
            ? (isEn ? `Saved ${displaySummary} (${totalMin} min) — Baseline set! 🏃` : `تم حفظ ${displaySummary} — خط البداية مسجل! 🏃`)
            : comp.deltaMinutes > 0
            ? (isEn ? `Saved ${displaySummary} • +${comp.deltaMinutes} min 📈 vs previous day!` : `عاش! ${displaySummary} • تحسن +${comp.deltaMinutes} د 📈 عن اليوم السابق!`)
            : comp.deltaMinutes === 0
            ? (isEn ? `Saved ${displaySummary} • Matched yesterday 🎯` : `تم حفظ ${displaySummary} • نفس أداء اليوم السابق 🎯`)
            : (isEn ? `Saved ${displaySummary} • ${Math.abs(comp.deltaMinutes)} min less than previous day` : `تم حفظ ${displaySummary} • أقل بـ ${Math.abs(comp.deltaMinutes)} د عن السابق`);

        showToast(evalMsg, "success");
        if (typeof IronApp !== "undefined") {
            if (IronApp.renderWorkoutLogs) IronApp.renderWorkoutLogs();
            if (IronApp.renderCardioEvaluationView) IronApp.renderCardioEvaluationView();
            if (IronApp.selectedProgramId) IronApp.selectProgram(IronApp.selectedProgramId);
        }
        return true;
    },

    refreshCardioUi(scope = "live", fullRerender = true) {
        if (fullRerender) {
            if (scope === "standalone") {
                if (typeof IronApp !== "undefined" && IronApp.renderCardioEvaluationView) {
                    IronApp.renderCardioEvaluationView();
                }
            } else {
                this.refreshCardioSectionDom();
            }
            return;
        }

        const state = this.getScopedCardioState(scope);
        const prefix = this.getCardioPrefix(scope);
        const isEn = typeof IronI18n !== "undefined" && IronI18n.isEn();
        const selectedKeys = this.getCardioSelectedKeys(state);
        const totalMin = this.getCardioTotalMinutes(state);

        const totalBadge = document.getElementById(`${prefix}TotalBadgeText`);
        if (totalBadge) {
            totalBadge.innerText = isEn
                ? `Total: ${totalMin} min • ${selectedKeys.length} ${selectedKeys.length === 1 ? "Machine" : "Machines"}`
                : `الإجمالي: ${totalMin} د • ${selectedKeys.length} ${selectedKeys.length === 1 ? "جهاز" : "أجهزة"}`;
        }

        const customSplitEl = document.getElementById(`${prefix}CustomSplitInput`);
        if (customSplitEl && document.activeElement !== customSplitEl) {
            customSplitEl.value = String(totalMin);
        }

        const jumpBadge = document.getElementById("liveGymCardioJumpBadge");
        if (jumpBadge && scope === "live") {
            jumpBadge.innerText = isEn
                ? `🏃 Cardio (${totalMin}m)`
                : `🏃 كارديو (${totalMin}د)`;
        }

        const compEl = document.getElementById(`${prefix}ComparisonBox`);
        if (compEl) {
            const user = typeof IronAuth !== "undefined" ? IronAuth.getCurrentUser() : null;
            const comp = this.getCardioComparison(user?.id, selectedKeys[0] || "treadmill", totalMin);
            compEl.innerHTML = this.formatCardioComparisonHtml(comp, totalMin, isEn);
        }
    },

    refreshCardioComparisonDom() {
        this.refreshCardioUi("live", false);
    },

    refreshCardioSectionDom() {
        const slot = document.getElementById("liveGymCardioSlot");
        if (slot) {
            slot.innerHTML = this.renderCardioSectionHtml();
        }
        const jumpBadge = document.getElementById("liveGymCardioJumpBadge");
        if (jumpBadge && this.currentWorkout) {
            const isEn = typeof IronI18n !== "undefined" && IronI18n.isEn();
            const totalMin = this.getCardioTotalMinutes(this.ensureCardioState());
            jumpBadge.innerText = isEn ? `🏃 Cardio (${totalMin}m)` : `🏃 كارديو (${totalMin}د)`;
        }
    },

    renderMultiMachineCardioHtml(cardioState, options = {}) {
        const scope = options.scope === "standalone" ? "standalone" : "live";
        const isEn = typeof IronI18n !== "undefined" && IronI18n.isEn();
        const catalog = this.getCardioMachineCatalog();
        const state = this.normalizeCardioState(cardioState);
        const prefix = this.getCardioPrefix(scope);
        const selectedKeys = this.getCardioSelectedKeys(state);
        const totalMin = this.getCardioTotalMinutes(state);
        const recMin = Math.max(0, parseInt(options.recommendedMinutes) || 0);
        const isCardioDay = Boolean(options.isCardioDay);
        const isStandalone = scope === "standalone";

        const user = typeof IronAuth !== "undefined" ? IronAuth.getCurrentUser() : null;
        const comp = this.getCardioComparison(user?.id, selectedKeys[0] || "treadmill", totalMin);
        const totalSec = this.getCardioStopwatchTotalSec(state);
        if (state.stopwatchRunning && !this.cardioIntervals[scope]) {
            setTimeout(() => this.startCardioTickerScoped(scope), 50);
        }

        const targetKey = state.stopwatchTargetKey || selectedKeys[0] || "treadmill";
        const targetMeta = catalog.find(m => m.key === targetKey) || catalog[0] || {};
        const splitPresets = isCardioDay ? [20, 30, 40, 45, 60] : [15, 20, 30, 40, 45];

        const titleText = isStandalone
            ? (isEn ? "Treadmill, Cycle & Elliptical — Multi-Machine Time Split" : "كارديو مرن متعدد الأجهزة (اختر جهازاً أو أكثر وقسّم التوقيت)")
            : isCardioDay
            ? (isEn ? "Cardio Day — Flexible Multi-Machine Time Split" : "يوم الكارديو المرن — اختر أكثر من جهاز وقسّم التوقيت")
            : (isEn ? "Post-Workout Flexible Cardio (1+ Machines)" : "كارديو آخر التمرين (مرن: اختر جهازاً أو أكثر وقسّم الوقت)");

        const subText = isCardioDay && recMin > 0
            ? (isEn ? `Target ${recMin} min — pick 1, 2 or 3 machines and split or customize duration` : `الهدف المقترح ${recMin} دقيقة — يمكنك اختيار جهاز أو أكثر وتقسيم التوقيت بينها بحرية`)
            : (isEn ? "Select multiple machines and split your minutes evenly or customize each machine" : "اضغط لاختيار جهاز أو أكثر، ثم قسّم الدقائق تلقائياً أو حدد مدة كل جهاز");

        const cardsHtml = isStandalone ? `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                ${catalog.map(m => {
                    const rawEx = typeof getExerciseById === "function" ? getExerciseById(m.exerciseId) : null;
                    const ex = (rawEx && typeof IronI18n !== "undefined") ? IronI18n.trExercise(rawEx) : rawEx;
                    const slot = state.machines[m.key] || { selected: false, minutes: 0 };
                    const isSelected = Boolean(slot.selected);
                    const dispName = isEn ? m.nameEn : m.nameAr;
                    const badge = isEn ? m.badgeEn : m.badgeAr;
                    return `
                        <div onclick="IronLiveGym.toggleCardioMachine('${m.key}', '${scope}')"
                            class="rounded-2xl border overflow-hidden cursor-pointer transition flex flex-col justify-between ${isSelected ? 'bg-sky-950/35 border-sky-400 shadow-lg shadow-sky-500/15' : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'}">
                            ${ex ? `
                                <div class="relative h-40 sm:h-44 bg-slate-950 overflow-hidden">
                                    <img src="${ex.gif}" onerror="this.onerror=null;this.src=IronApp.getExerciseFallbackSvg('${m.nameEn}')"
                                        class="w-full h-full object-cover" alt="${dispName}">
                                    <div class="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-slate-950/85 text-[10px] font-black text-sky-300 border border-sky-500/35">
                                        ${badge}
                                    </div>
                                    <div class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg text-[10px] font-black ${isSelected ? 'bg-sky-500 text-slate-950 shadow' : 'bg-slate-950/85 text-gray-300 border border-slate-700'}">
                                        ${isSelected ? `✓ ${slot.minutes > 0 ? slot.minutes + (isEn ? 'm' : 'د') : (isEn ? 'Active' : 'مختار')}` : `+ ${isEn ? 'Add' : 'إضافة'}`}
                                    </div>
                                </div>
                            ` : ""}
                            <div class="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                                <div>
                                    <h5 class="font-black text-white text-sm">${m.icon} ${dispName}</h5>
                                    ${ex ? `<p class="text-[11px] text-gray-300 mt-1 line-clamp-2 leading-relaxed">${ex.execution}</p>` : ""}
                                </div>
                                ${ex ? `
                                    <button type="button" onclick="event.stopPropagation(); IronApp.openExerciseDetail('${ex.id}')"
                                        class="w-full py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 text-[11px] font-black transition">
                                        📷 ${isEn ? "Full Technique & Mistakes" : "شرح الأداء والأخطاء الكامل ←"}
                                    </button>
                                ` : ""}
                            </div>
                        </div>
                    `;
                }).join("")}
            </div>
        ` : `
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                ${catalog.map(m => {
                    const exObj = typeof getExerciseById === "function" ? getExerciseById(m.exerciseId) : null;
                    const slot = state.machines[m.key] || { selected: false, minutes: 0 };
                    const active = Boolean(slot.selected);
                    const dispName = isEn ? m.nameEn : m.nameAr;
                    return `
                        <div onclick="IronLiveGym.toggleCardioMachine('${m.key}', '${scope}')"
                            role="button" tabindex="0"
                            class="rounded-xl p-2 border text-start cursor-pointer transition flex items-center sm:flex-col gap-2.5 sm:gap-1.5 ${active ? 'bg-sky-950/35 border-sky-400 shadow-sm shadow-sky-500/20' : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'}">
                            ${exObj ? `<img src="${exObj.gif}" onerror="this.onerror=null;this.src=IronApp.getExerciseFallbackSvg('${m.nameEn}')" alt="${dispName}" class="w-16 h-12 sm:w-full ${isCardioDay ? 'sm:h-20' : 'sm:h-14'} rounded-lg object-cover bg-slate-950 border border-slate-800 flex-shrink-0">` : ""}
                            <div class="flex-1 sm:w-full min-w-0 flex items-center justify-between gap-1.5">
                                <div class="min-w-0">
                                    <div class="text-[11px] font-black leading-tight ${active ? 'text-sky-300' : 'text-gray-200'} truncate">${m.icon} ${dispName}</div>
                                    <div class="text-[10px] ${active ? 'text-emerald-300 font-bold' : 'text-gray-400'}">${active ? (slot.minutes > 0 ? `✓ ${slot.minutes} ${isEn ? 'min' : 'د'}` : `✓ ${isEn ? 'Selected' : 'محدد'}`) : `+ ${isEn ? 'Select' : 'اختيار'}`}</div>
                                </div>
                                ${exObj ? `
                                    <button type="button" onclick="event.stopPropagation(); IronApp.openExerciseDetail('${exObj.id}')" title="${isEn ? 'Guide' : 'شرح الجهاز'}"
                                        class="px-1.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 text-[10px] font-bold flex-shrink-0">
                                        📷
                                    </button>
                                ` : ""}
                            </div>
                        </div>
                    `;
                }).join("")}
            </div>
        `;

        return `
            <div class="bg-slate-950/75 border border-sky-500/35 rounded-2xl p-3 sm:p-4 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-500/35 text-sky-300 flex items-center justify-center text-base flex-shrink-0">${isCardioDay ? "🔥" : "🏃"}</span>
                        <div class="min-w-0">
                            <div class="text-xs sm:text-sm font-black text-white leading-snug">${titleText}</div>
                            <div class="text-[10px] sm:text-[11px] text-gray-400">${subText}</div>
                        </div>
                    </div>
                    <div class="flex items-center gap-1.5 flex-wrap">
                        ${recMin > 0 ? `<span class="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[10px] font-black">🎯 ${isEn ? `Target ${recMin}m` : `الموصى به ${recMin} د`}</span>` : ""}
                        <span id="${prefix}TotalBadgeText" class="px-2.5 py-1 rounded-lg bg-sky-500/15 border border-sky-500/40 text-sky-300 text-[11px] font-black">
                            ${isEn ? `Total: ${totalMin} min • ${selectedKeys.length} ${selectedKeys.length === 1 ? "Machine" : "Machines"}` : `الإجمالي: ${totalMin} د • ${selectedKeys.length} ${selectedKeys.length === 1 ? "جهاز" : "أجهزة"}`}
                        </span>
                    </div>
                </div>

                ${cardsHtml}

                <!-- شريط تقسيم التوقيت الذكي على الأجهزة المختارة -->
                <div class="bg-slate-900/80 border border-slate-800 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="text-[11px] font-black text-sky-300">⚖️ ${isEn ? `Split across (${selectedKeys.length}):` : `تقسيم الوقت على (${selectedKeys.length}):`}</span>
                        ${splitPresets.map(min => `
                            <button type="button" onclick="IronLiveGym.splitCardioMinutesEqual(${min}, '${scope}')"
                                class="px-2 py-1 rounded-lg text-[11px] font-black border transition ${totalMin === min ? 'bg-sky-500 text-slate-950 border-sky-400' : 'bg-slate-950/75 text-gray-200 border-slate-700 hover:border-sky-400'}">
                                ${min}${isEn ? "m" : "د"}
                            </button>
                        `).join("")}
                    </div>
                    <div class="flex items-center gap-1.5">
                        <input id="${prefix}CustomSplitInput" type="number" min="0" max="240" value="${totalMin}"
                            class="w-14 bg-slate-950 border border-slate-700 rounded-lg py-1 text-center text-xs font-black text-sky-300 font-mono outline-none focus:border-sky-400">
                        <button type="button" onclick="IronLiveGym.splitCardioFromCustomInput('${scope}')"
                            class="px-2.5 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 text-[11px] font-black transition whitespace-nowrap">
                            ⚖️ ${isEn ? "Split Equally" : "قسّم بالتساوي"}
                        </button>
                    </div>
                </div>

                <!-- تفاصيل وقت وملاحظة كل جهاز محدد -->
                <div class="space-y-2">
                    ${selectedKeys.map(key => {
                        const meta = catalog.find(m => m.key === key) || {};
                        const slot = state.machines[key] || { minutes: 0, note: "" };
                        const dispName = isEn ? meta.nameEn : meta.nameAr;
                        const isTimerTarget = targetKey === key;
                        return `
                            <div class="bg-slate-900/85 border border-slate-800 rounded-xl p-2.5 flex flex-col md:flex-row md:items-center gap-2">
                                <div class="flex items-center justify-between gap-2 md:w-52 flex-shrink-0">
                                    <span class="text-xs font-black text-white truncate">${meta.icon || "🏃"} ${dispName}</span>
                                    <div class="flex items-center gap-1">
                                        ${selectedKeys.length > 1 ? `
                                            <button type="button" onclick="IronLiveGym.setCardioStopwatchTarget('${key}', '${scope}')"
                                                title="${isEn ? 'Link stopwatch to this machine' : 'ربط المؤقت بهذا الجهاز'}"
                                                class="px-1.5 py-0.5 rounded text-[10px] font-bold border transition ${isTimerTarget ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-slate-800 text-gray-400 border-slate-700 hover:text-amber-300'}">
                                                ⏱️
                                            </button>
                                            <button type="button" onclick="IronLiveGym.toggleCardioMachine('${key}', '${scope}')"
                                                title="${isEn ? 'Remove machine' : 'إزالة الجهاز'}"
                                                class="px-1.5 py-0.5 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-[10px] font-bold">
                                                ✕
                                            </button>
                                        ` : ""}
                                    </div>
                                </div>

                                <div class="flex items-center gap-1.5 flex-shrink-0">
                                    <button type="button" onclick="IronLiveGym.adjustCardioMachineMinutes('${key}', -5, '${scope}')"
                                        class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-black text-white">-5</button>
                                    <input id="${prefix}MinInput_${key}" type="number" min="0" max="240" value="${slot.minutes || 0}"
                                        oninput="IronLiveGym.setCardioMachineMinutes('${key}', this.value, '${scope}', false)"
                                        class="w-14 bg-slate-950 border border-sky-500/40 rounded-lg py-1 text-center text-xs font-black text-sky-300 font-mono outline-none">
                                    <span class="text-[11px] font-bold text-gray-400">${isEn ? "min" : "د"}</span>
                                    <button type="button" onclick="IronLiveGym.adjustCardioMachineMinutes('${key}', 5, '${scope}')"
                                        class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-black text-white">+5</button>
                                </div>

                                <input type="text" value="${(slot.note || '').replace(/"/g, '&quot;')}"
                                    oninput="IronLiveGym.setCardioMachineNote('${key}', this.value, '${scope}')"
                                    placeholder="${isEn ? (meta.targetHintEn || 'Speed / Incline / Level') : (meta.targetHintAr || 'السرعة / الميلان / المستوى')}"
                                    class="flex-1 w-full bg-slate-950/90 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white placeholder-gray-500 outline-none focus:border-sky-500">
                            </div>
                        `;
                    }).join("")}
                </div>

                <!-- المؤقت المباشر + تقييم التطور + زر الحفظ للكارديو المستقل -->
                <div class="grid grid-cols-1 ${isStandalone ? 'lg:grid-cols-2' : 'md:grid-cols-2'} gap-2.5 items-center">
                    <div class="flex flex-wrap items-center gap-2 bg-slate-900/85 border border-slate-800 rounded-xl p-2">
                        <span class="text-[10px] font-bold text-gray-300 truncate max-w-[120px]">${targetMeta.icon || "⏱️"} ${isEn ? (targetMeta.nameEn || "Timer") : (targetMeta.nameAr || "المؤقت")}</span>
                        <span id="${prefix}StopwatchText" class="font-mono text-xs font-black text-amber-300 px-2 py-1 rounded bg-slate-950 border border-slate-800">${this.formatDurationClock(totalSec)}</span>
                        <button type="button" onclick="IronLiveGym.toggleCardioStopwatchScoped('${scope}')"
                            class="flex-1 py-1 px-2.5 rounded-lg text-[11px] font-black transition ${state.stopwatchRunning ? 'bg-amber-500 text-slate-950' : 'bg-sky-500/20 text-sky-300 border border-sky-500/40'}">
                            ${state.stopwatchRunning ? (isEn ? "⏸ Pause" : "⏸ إيقاف") : (isEn ? "▶ Timer" : "▶ مؤقت")}
                        </button>
                        <button type="button" onclick="IronLiveGym.stopCardioStopwatchScoped(true, '${scope}')" title="${isEn ? 'Reset timer' : 'تصفير المؤقت'}"
                            class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-gray-300">🔄</button>
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-2 text-[11px]">
                        <div id="${prefix}ComparisonBox" class="flex-1 min-w-0">${this.formatCardioComparisonHtml(comp, totalMin, isEn)}</div>
                        ${isStandalone ? `
                            <button type="button" onclick="IronApp.saveStandaloneCardio()"
                                class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 text-slate-950 font-black text-xs shadow-lg shadow-sky-500/20 hover:opacity-90 transition whitespace-nowrap">
                                ${isEn ? "Save Cardio ✅" : "حفظ الكارديو ✅"}
                            </button>
                        ` : ""}
                    </div>
                </div>
            </div>
        `;
    },

    renderCardioSectionHtml() {
        const cardio = this.ensureCardioState();
        const isGymCardioDay = Boolean(this.currentWorkout?.isCardioDay) && this.currentWorkout?.programId !== "prog_home";
        return this.renderMultiMachineCardioHtml(cardio, {
            scope: "live",
            isCardioDay: isGymCardioDay,
            recommendedMinutes: this.currentWorkout?.recommendedCardioMinutes || 0
        });
    },

    // إنهاء التمرين وحفظ البيانات وأسماء التمارين المنجزة في سجل المتدرب
    async finishWorkout() {
        if (!this.currentWorkout) return;
        const isEn = typeof IronI18n !== "undefined" && IronI18n.isEn();
        const w = this.currentWorkout;
        const isGymCardioDay = Boolean(w.isCardioDay) && w.programId !== "prog_home";

        const cardioState = this.ensureCardioState();
        if (cardioState.stopwatchRunning) {
            const totalSec = this.getCardioStopwatchTotalSec(cardioState);
            if (totalSec >= 30) {
                const targetKey = cardioState.stopwatchTargetKey || this.getCardioSelectedKeys(cardioState)[0];
                const slot = cardioState.machines[targetKey];
                if (slot) {
                    slot.minutes = Math.max(slot.minutes || 0, Math.max(1, Math.round(totalSec / 60)));
                }
            }
        }
        this.stopCardioStopwatch(false);

        const cardioEntries = this.buildCardioEntries(cardioState);
        const cardioMin = cardioEntries.reduce((s, e) => s + e.durationMinutes, 0);

        let totalSets = w.exercises.reduce((acc, ex) => acc + ex.sets.length, 0);
        let completedSets = w.exercises.reduce((acc, ex) => acc + ex.sets.filter(s => s.completed).length, 0);

        if (isGymCardioDay) {
            if (cardioEntries.length === 0 || cardioMin === 0) {
                showToast(isEn ? "Please set cardio duration (at least 1 min) before saving Cardio Day" : "يرجى إدخال وقت الكارديو (دقيقة على الأقل) لجهاز واحد على الأقل قبل حفظ اليوم", "error");
                return;
            }
            totalSets = cardioEntries.length;
            completedSets = cardioEntries.length;
        } else if (completedSets === 0 && cardioMin === 0) {
            const errMsg = typeof IronI18n !== "undefined"
                ? IronI18n.t("gym_err_no_sets")
                : (isEn ? "Please mark at least one set as Complete (✓) before saving the workout" : "يرجى إتمام جولة واحدة على الأقل (الضغط على Complete) قبل حفظ التمرين");
            showToast(errMsg, "error");
            return;
        }

        this.stopRestTimer();

        const user = IronAuth.getCurrentUser();
        const traineeId = user && user.id ? user.id : "guest";

        const totalVolumeKg = isGymCardioDay ? 0 : w.exercises.reduce((acc, ex) => {
            return acc + ex.sets.reduce((sAcc, s) => {
                const wKg = parseFloat(s.weight) || 0;
                const r = parseInt(s.actualReps) || parseInt(ex.repsTarget) || 8;
                return sAcc + (s.completed && wKg > 0 ? wKg * r : 0);
            }, 0);
        }, 0);

        // استخراج التمارين المنجزة + أجهزة الكارديو المختارة في الجلسة
        const completedExercises = isGymCardioDay
            ? [...cardioEntries]
            : w.exercises
                .map(ex => {
                    const doneSets = ex.sets.filter(s => s.completed);
                    if (doneSets.length === 0) return null;
                    const maxWeightKg = doneSets.reduce((max, s) => Math.max(max, parseFloat(s.weight) || 0), 0);
                    return {
                        exerciseId: ex.exerciseId,
                        name: ex.displayNameEn || (ex.details ? ex.details.nameEn : ex.exerciseId),
                        completedSets: doneSets.length,
                        totalSets: ex.sets.length,
                        isFull: doneSets.length === ex.sets.length,
                        maxWeightKg: Math.round(maxWeightKg * 10) / 10
                    };
                })
                .filter(Boolean);

        if (!isGymCardioDay && cardioEntries.length > 0) {
            completedExercises.push(...cardioEntries);
            if (completedSets === 0) {
                completedSets = cardioEntries.length;
                totalSets = cardioEntries.length;
            }
        }

        const entry = {
            id: "log_" + Date.now(),
            traineeId,
            date: new Date().toISOString(),
            programId: w.programId,
            programName: w.programName,
            dayTitle: w.dayTitle,
            completedSets,
            totalSets,
            totalVolumeKg: Math.round(totalVolumeKg),
            completedExercises
        };
        if (typeof IronSupabase !== "undefined" && IronSupabase.isAvailable() && user?.id) {
            await IronSupabase.insertWorkoutLog(entry, user.traineeData?.authUserId || null);
        } else if (typeof IronSupabase !== "undefined") {
            IronSupabase.cache.workoutLogs.unshift(entry);
        }

        sessionStorage.removeItem("iron_active_workout");
        closeModal("liveGymModal");
        showToast(
            isGymCardioDay
                ? (isEn ? `Cardio Day saved! 🔥 ${cardioMin} min across ${cardioEntries.length} machine(s)` : `عاش! 🔥 تم حفظ يوم الكارديو (${cardioMin} دقيقة على ${cardioEntries.length} جهاز)`)
                : (isEn ? "Great workout! 🔥 Session & completed exercises saved" : "عاش يا وحش! 🔥 تم حفظ الجلسة والتمارين والكارديو في سجلك"),
            "success"
        );
        this.currentWorkout = null;

        if (typeof IronApp !== "undefined") {
            if (IronApp.renderWorkoutLogs) IronApp.renderWorkoutLogs();
            if (IronApp.renderCardioEvaluationView) IronApp.renderCardioEvaluationView();
            if (IronApp.renderSpecialtyProgramView && (w.programId === "prog_home" || w.programId === "prog_csection")) {
                IronApp.renderSpecialtyProgramView(w.programId);
            }
            if (IronApp.selectProgram && IronApp.selectedProgramId) IronApp.selectProgram(IronApp.selectedProgramId);
        }
    },

    // رسم واجهة الجيم التفاعلية (التمارين بالإنجليزية أو يوم الكارديو المرن بالكامل)
    renderLiveGymModal() {
        const modal = document.getElementById("liveGymModalContent");
        if (!modal || !this.currentWorkout) return;

        const w = this.currentWorkout;
        const isEn = typeof IronI18n !== "undefined" && IronI18n.isEn();
        const txt = (k, v) => typeof IronI18n !== "undefined" ? IronI18n.t(k, v) : k;
        const isGymCardioDay = Boolean(w.isCardioDay) && w.programId !== "prog_home";
        const cardioState = this.ensureCardioState();
        const cardioTotalMin = this.getCardioTotalMinutes(cardioState);

        if (isGymCardioDay) {
            const headingTitle = isEn ? w.dayTitle : (w.dayTitleAr || w.dayTitle);
            modal.innerHTML = `
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-3 sm:mb-4">
                    <div dir="${isEn ? 'ltr' : 'rtl'}" class="${isEn ? 'text-left' : 'text-right'} min-w-0 flex-1">
                        <span class="text-[11px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30 inline-block max-w-full truncate">${w.programName}</span>
                        <h3 class="text-base sm:text-lg font-black text-white mt-1 truncate">${headingTitle}</h3>
                    </div>
                    <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                        <button onclick="IronLiveGym.resetAllWorkoutSets()" class="px-2 sm:px-2.5 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 font-bold text-[11px] sm:text-xs rounded-lg transition whitespace-nowrap">
                            ${txt("gym_reset_all_btn")}
                        </button>
                        <button onclick="IronLiveGym.finishWorkout()" class="px-2.5 sm:px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-[11px] sm:text-xs rounded-lg shadow-lg shadow-emerald-500/20 hover:opacity-90 whitespace-nowrap">
                            ${txt("gym_finish")}
                        </button>
                        <button onclick="closeModal('liveGymModal')" class="text-gray-400 hover:text-white text-xl p-1">✕</button>
                    </div>
                </div>

                <div id="liveGymCardioSlot" class="mb-2">
                    ${this.renderCardioSectionHtml()}
                </div>
            `;
            return;
        }

        const ex = w.exercises[this.activeExerciseIndex] || w.exercises[0];
        if (!ex) return;
        const rawDetails = ex.details || { nameEn: ex.displayNameEn, gif: "", muscle: "Workout", execution: "" };
        const details = typeof IronI18n !== "undefined" ? IronI18n.trExercise(rawDetails) : rawDetails;
        const isRehab = w.programId === "prog_csection" || rawDetails.muscle === "بعد الولادة القيصرية";
        const exerciseTitleEn = ex.displayNameEn || details.nameEn;
        const exerciseTitleDisp = isRehab && !isEn && rawDetails.nameAr ? rawDetails.nameAr : exerciseTitleEn;

        const doneExercisesInSession = w.exercises
            .map(item => {
                const dCount = item.sets.filter(s => s.completed).length;
                if (dCount === 0) return null;
                return {
                    name: item.displayNameEn || item.details?.nameEn || item.exerciseId,
                    done: dCount,
                    total: item.sets.length,
                    full: dCount === item.sets.length
                };
            })
            .filter(Boolean);

        modal.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-3 sm:mb-4">
                <div dir="ltr" class="text-left min-w-0 flex-1">
                    <span class="text-[11px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 inline-block max-w-full truncate">${w.programName}</span>
                    <h3 class="text-base sm:text-lg font-black text-white mt-1 truncate">${w.dayTitle}</h3>
                </div>
                <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                    ${w.programId === "prog_csection" ? "" : `
                        <button type="button" onclick="document.getElementById('liveGymCardioSlot')?.scrollIntoView({ behavior: 'smooth', block: 'start' })"
                            id="liveGymCardioJumpBadge"
                            class="px-2 sm:px-2.5 py-1.5 bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/35 font-bold text-[11px] sm:text-xs rounded-lg transition whitespace-nowrap">
                            ${isEn ? `🏃 Cardio (${cardioTotalMin}m)` : `🏃 كارديو (${cardioTotalMin}د)`}
                        </button>
                    `}
                    <button onclick="IronLiveGym.resetAllWorkoutSets()" class="px-2 sm:px-2.5 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 font-bold text-[11px] sm:text-xs rounded-lg transition whitespace-nowrap">
                        ${txt("gym_reset_all_btn")}
                    </button>
                    <button onclick="IronLiveGym.finishWorkout()" class="px-2.5 sm:px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-[11px] sm:text-xs rounded-lg shadow-lg shadow-emerald-500/20 hover:opacity-90 whitespace-nowrap">
                        ${txt("gym_finish")}
                    </button>
                    <button onclick="closeModal('liveGymModal')" class="text-gray-400 hover:text-white text-xl p-1">✕</button>
                </div>
            </div>

            <!-- مؤشر التنقل بين تمارين اليوم (عمودان على الجوال، صفان متناسقان على الشاشات الأوسع) -->
            <div class="live-gym-ex-tabs grid gap-1.5 sm:gap-2 mb-3" dir="ltr" style="--gym-cols: ${Math.max(2, Math.ceil(w.exercises.length / 2))};">
                ${w.exercises.map((item, idx) => {
                    const label = (isRehab && !isEn && item.details?.nameAr) ? item.details.nameAr : (item.displayNameEn || item.details?.nameEn || `Exercise ${idx + 1}`);
                    const prefix = item.pair ? `${item.pair}.` : `${idx + 1}.`;
                    const doneSetsCount = item.sets.filter(s => s.completed).length;
                    const totalSetsCount = item.sets.length;
                    const isAllDone = doneSetsCount === totalSetsCount && totalSetsCount > 0;
                    const isPartialDone = doneSetsCount > 0 && doneSetsCount < totalSetsCount;
                    const isActive = idx === this.activeExerciseIndex;
                    const progressBadge = isAllDone
                        ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-black shrink-0 ${isActive ? 'bg-slate-950/30 text-slate-950' : 'bg-emerald-500/20 text-emerald-400'}">✓ ${doneSetsCount}/${totalSetsCount}</span>`
                        : isPartialDone
                        ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-black shrink-0 ${isActive ? 'bg-slate-950/30 text-slate-950' : 'bg-amber-500/20 text-amber-400'}">⚡ ${doneSetsCount}/${totalSetsCount}</span>`
                        : '';
                    return `
                        <button onclick="if(typeof IronApp!=='undefined'&&IronApp.stopBreathPacer)IronApp.stopBreathPacer(); IronLiveGym.activeExerciseIndex = ${idx}; IronLiveGym.saveDraftSession(); IronLiveGym.renderLiveGymModal();" 
                            class="px-2.5 py-2 rounded-lg text-xs font-bold transition flex items-center justify-between gap-1.5 text-left min-w-0 ${isActive ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : isAllDone ? 'bg-emerald-950/50 text-emerald-300 border border-emerald-500/30' : isPartialDone ? 'bg-amber-950/40 text-amber-300 border border-amber-500/30' : 'bg-slate-800 text-gray-300 hover:bg-slate-700'}">
                            <span class="truncate" title="${prefix} ${label}">${prefix} ${label}</span>
                            ${progressBadge}
                        </button>
                    `;
                }).join('')}
            </div>

            ${doneExercisesInSession.length > 0 ? `
                <div class="bg-slate-900/90 border border-sky-500/30 rounded-xl p-2.5 mb-4">
                    <div class="text-[11px] font-black wo-summary-heading mb-1.5">${txt("gym_done_exercises_bar", { count: doneExercisesInSession.length, total: w.exercises.length })}</div>
                    <div class="flex flex-wrap gap-1.5" dir="ltr">
                        ${doneExercisesInSession.map(d => `
                            <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold border ${d.full ? 'wo-ex-pill-done' : 'wo-ex-pill-partial'}">
                                ${d.full ? '✓' : '⚡'} ${d.name} (${d.done}/${d.total})
                            </span>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            <!-- بطاقة التمرين الحالي النشط -->
            <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 sm:p-4 mb-3 sm:mb-4">
                <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center">
                    <div class="relative ${isRehab ? 'w-full sm:w-56 h-44 sm:h-48 bg-[#0b1220]' : 'w-full sm:w-44 h-36 sm:h-44 bg-slate-950'} rounded-xl overflow-hidden border border-slate-800 flex-shrink-0">
                        <img src="${details.gif}" onerror="this.onerror=null;this.src=IronApp.getExerciseFallbackSvg('${exerciseTitleEn}')" class="w-full h-full object-contain" alt="${exerciseTitleEn}">
                        ${ex.pair ? `
                            <div class="absolute top-2 left-2 bg-amber-500 text-slate-950 px-2 py-0.5 rounded text-[11px] font-black">
                                ${ex.pair}
                            </div>
                        ` : ''}
                    </div>

                    <div class="flex-1 w-full min-w-0">
                        <div class="flex justify-between items-start gap-2">
                            <div dir="${isRehab && !isEn ? 'rtl' : 'ltr'}" class="${isRehab && !isEn ? 'text-right' : 'text-left'} min-w-0">
                                <div class="text-[11px] text-emerald-400 font-bold uppercase tracking-wide mb-0.5">
                                    ${txt("gym_ex_of", { idx: this.activeExerciseIndex + 1, total: w.exercises.length })}
                                </div>
                                <h2 class="text-base sm:text-xl font-black text-white leading-tight break-words">${exerciseTitleDisp}</h2>
                                <div class="text-xs text-gray-400 font-mono mt-1">${details.equipment || ''}</div>
                            </div>
                            <!-- زر اقتراح بديل للجهاز المشغول -->
                            <button onclick="IronLiveGym.openAlternativesModal(${this.activeExerciseIndex})" 
                                class="px-2.5 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-lg text-[11px] sm:text-xs font-bold transition flex items-center gap-1 flex-shrink-0 whitespace-nowrap">
                                <span>${isRehab ? (isEn ? "🔄 Alternative" : "🔄 تمرين بديل") : txt("gym_busy")}</span>
                            </button>
                        </div>

                        <div class="grid grid-cols-3 gap-1.5 sm:gap-2 text-center text-xs my-2.5 sm:my-3 bg-slate-950/60 p-2 sm:p-2.5 rounded-xl border border-slate-800/80" dir="ltr">
                            <div>
                                <div class="text-[11px] sm:text-xs text-gray-400 font-bold">Sets</div>
                                <div class="font-black text-white text-sm sm:text-base">${ex.setsTarget}</div>
                            </div>
                            <div>
                                <div class="text-[11px] sm:text-xs text-gray-400 font-bold">Reps</div>
                                <div class="font-black text-emerald-400 text-sm sm:text-base">${ex.repsTarget}</div>
                            </div>
                            <div>
                                <div class="text-[11px] sm:text-xs text-gray-400 font-bold">Rest</div>
                                <div class="font-black text-amber-400 text-sm sm:text-base">${ex.restSec}s</div>
                            </div>
                        </div>

                        ${isRehab ? `
                            <div class="space-y-1.5 text-xs leading-relaxed">
                                ${details.setup ? `<p class="text-gray-300"><strong class="text-emerald-400">${isEn ? '🏁 Pose:' : '🏁 الوضعية:'}</strong> ${details.setup}</p>` : ''}
                                ${details.execution ? `<p class="text-gray-300"><strong class="text-cyan-300">${isEn ? '🎯 Move:' : '🎯 الحركة:'}</strong> ${details.execution}</p>` : ''}
                                ${details.breathing ? `<p class="text-sky-300 font-bold">💨 ${details.breathing}</p>` : ''}
                            </div>
                        ` : `${details.execution ? `<p class="text-xs text-gray-300 leading-relaxed"><strong class="text-emerald-400">${txt("gym_tech")}</strong> ${details.execution}</p>` : ''}`}
                    </div>
                </div>
                ${isRehab && typeof IronApp !== "undefined" && IronApp.renderBreathPacerHtml ? `<div class="mt-3">${IronApp.renderBreathPacerHtml(rawDetails, "gym", parseInt(ex.repsTarget) || 8)}</div>` : ''}
            </div>

            <!-- جدول الجولات وتسجيل الأوزان -->
            <div class="bg-slate-900/60 border border-slate-800 rounded-2xl p-3 sm:p-4 mb-3">
                <div class="flex flex-wrap justify-between items-center gap-2 mb-3">
                    <h4 class="font-black text-xs sm:text-sm text-white flex items-center gap-2">
                        <span>${txt("gym_log_title")} (${ex.setsTarget} × ${ex.repsTarget})</span>
                    </h4>
                    <div class="flex items-center gap-2">
                        <span class="text-xs text-gray-400 hidden sm:inline">${isRehab ? (isEn ? "Complete each gentle set safely" : "أكمل كل جولة بهدوء ودون ألم") : txt("gym_log_hint")}</span>
                        <button type="button" onclick="IronLiveGym.resetExerciseSets(${this.activeExerciseIndex})"
                            class="px-2.5 py-1 bg-slate-800 hover:bg-rose-500/20 text-gray-300 hover:text-rose-300 border border-slate-700 hover:border-rose-500/30 rounded-lg text-[11px] font-bold transition whitespace-nowrap">
                            ${txt("gym_reset_ex_btn")}
                        </button>
                    </div>
                </div>

                <div class="space-y-2 max-h-[38vh] overflow-y-auto pr-0.5 sm:pr-1">
                    <div class="grid grid-cols-12 gap-1.5 sm:gap-2 text-center text-[10px] sm:text-[11px] font-bold text-gray-400 px-1.5 sm:px-2" dir="ltr">
                        <div class="col-span-2">Set</div>
                        <div class="col-span-3">${isRehab ? (isEn ? "Feel / Note" : "الشعور / المقاومة") : "Weight"}</div>
                        <div class="col-span-3">Reps</div>
                        <div class="col-span-4">Done</div>
                    </div>

                    ${ex.sets.map((s, sIdx) => `
                        <div class="grid grid-cols-12 gap-1.5 sm:gap-2 items-center p-1.5 sm:p-2 rounded-xl border transition ${s.completed ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-slate-950/60 border-slate-800'}">
                            <div class="col-span-2 text-center font-black ${s.completed ? 'text-emerald-400' : 'text-gray-300'} text-[11px] sm:text-xs" dir="ltr">
                                #${s.setNumber}
                            </div>
                            <div class="col-span-3">
                                <input type="${isRehab ? 'text' : 'number'}" placeholder="${isRehab ? (isEn ? 'Easy' : 'مريح') : 'kg'}" value="${s.weight}" 
                                    oninput="IronLiveGym.currentWorkout.exercises[${this.activeExerciseIndex}].sets[${sIdx}].weight = this.value; IronLiveGym.saveDraftSession();"
                                    class="w-full bg-slate-900 border border-slate-700/80 rounded-lg p-1.5 text-center text-xs text-white font-bold focus:border-emerald-500 outline-none">
                            </div>
                            <div class="col-span-3">
                                <input type="number" placeholder="${ex.repsTarget}" value="${s.actualReps}" 
                                    oninput="IronLiveGym.currentWorkout.exercises[${this.activeExerciseIndex}].sets[${sIdx}].actualReps = this.value; IronLiveGym.saveDraftSession();"
                                    class="w-full bg-slate-900 border border-slate-700/80 rounded-lg p-1.5 text-center text-xs text-white font-bold focus:border-emerald-500 outline-none">
                            </div>
                            <div class="col-span-4 flex items-center justify-center">
                                <button onclick="IronLiveGym.toggleSetComplete(${this.activeExerciseIndex}, ${sIdx})"
                                    class="w-full py-1.5 px-1 rounded-lg font-bold text-[11px] sm:text-xs transition flex items-center justify-center gap-1 whitespace-nowrap ${s.completed ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'bg-slate-800 hover:bg-slate-700 text-gray-300'}">
                                    <span>${s.completed ? 'Done ✓' : 'Complete'}</span>
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- كارديو آخر التمرين المرن (اختيار جهاز أو أكثر وتقسيم التوقيت) -->
            ${w.programId === "prog_csection" ? "" : `
                <div id="liveGymCardioSlot">
                    ${this.renderCardioSectionHtml()}
                </div>
            `}
        `;
    }
};
