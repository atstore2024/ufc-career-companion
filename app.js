
// UFC Career Companion
// Fight Assistant V1.0
// Rule-based analysis - No paid API

document.addEventListener("DOMContentLoaded", () => {

    const opponent = document.getElementById("opponent");
    const tendencies = document.getElementById("tendencies");
    const button = document.querySelector(".primary");
    const assistant = document.querySelector(".assistant");

    if (!opponent || !tendencies || !button || !assistant) {
        return;
    }

    tendencies.value = tendencies.value.trim();

    button.disabled = false;

    const notice = assistant.querySelector("small");

    if (notice) {
        notice.textContent =
            "Gratis regelbaseret Fight Assistant";
    }

    const result = document.createElement("section");

    result.id = "analysisResult";
    result.className = "analysis-result";
    result.hidden = true;
    result.setAttribute("aria-live", "polite");

    assistant.appendChild(result);

    // Check Game Plan keywords

    function contains(text, keywords) {
        return keywords.some(word => text.includes(word));
    }

    // Analyse opponent

    function analyseOpponent(name, gamePlan) {

        const text = gamePlan.toLowerCase();

        const styles = [];
        const strategy = [];
        const offense = [];
        const defense = [];

        let finish =
            "Vent på en tydelig åbning frem for at tvinge en afslutning.";

        // Aggressive opponent

        if (contains(text, [
            "aggressive",
            "aggression",
            "pressure",
            "rush",
            "aggressiv",
            "presser"
        ])) {

            styles.push("Aggressive Pressure Fighter");

            strategy.push(
                "Hold afstand og lad modstanderen bruge stamina."
            );

            offense.push(
                "Jab, Straight og Front Kick."
            );

            defense.push(
                "High Block, Footwork og kontrollerede counters."
            );

            finish =
                "Søg KO med counters, når modstanderen er træt.";
        }

        // Early round aggression

        if (contains(text, [
            "first two minutes",
            "first 2 minutes",
            "first round",
            "round 1",
            "early aggression",
            "første runde"
        ])) {

            styles.push("Early Round Threat");

            strategy.push(
                "Spil kontrolleret i starten af kampen. Undgå unødvendige exchanges."
            );

            defense.push(
                "Beskyt hovedet og bevæg dig væk fra buret."
            );
        }

        // Striking opponent

        if (contains(text, [
            "striker",
            "striking",
            "kickboxing",
            "boxing",
            "punches",
            "kickboxer"
        ])) {

            styles.push("Striking Threat");

            strategy.push(
                "Variér mellem hoved, krop og ben."
            );

            offense.push(
                "Jab-Straight, Body Hook og Low Kick."
            );

            defense.push(
                "Brug afstand, blocks og korte defensive bevægelser."
            );
        }

        // Wrestling opponent

        if (contains(text, [
            "wrestler",
            "wrestling",
            "takedown",
            "grappling",
            "brydning"
        ])) {

            styles.push("Wrestling Threat");

            strategy.push(
                "Hold kampen stående, hvis det er din styrke."
            );

            offense.push(
                "Korte boksekombinationer og kontrollerede body shots."
            );

            defense.push(
                "Vær klar til Takedown Defense. Undgå overforbrug af kicks."
            );
        }

        // Submission opponent

        if (contains(text, [
            "submission",
            "jiu-jitsu",
            "bjj",
            "armbar",
            "triangle",
            "choke"
        ])) {

            styles.push("Submission Related");

            strategy.push(
                "Prioritér stamina og sikre positioner i grappling."
            );

            defense.push(
                "Undgå forhastede transitions og forsvar submission-forsøg."
            );
        }

        // Previous loss to Guillotine

        const mentionsGuillotine = contains(text, [
            "guillotine"
        ]);

        const mentionsLoss = contains(text, [
            "lost",
            "loss",
            "defeated",
            "tabte",
            "nederlag"
        ]);

        if (mentionsGuillotine && mentionsLoss) {

            styles.push("Possible Guillotine Opportunity");

            strategy.push(
                "Hvis modstanderen tidligere har tabt til Guillotine Choke, kan det være værd at undersøge muligheden."
            );

            finish =
                "Forsøg kun Guillotine Choke fra en gyldig position, hvis din fighter har movet og en stamina-fordel.";
        }

        // Stamina information

        if (contains(text, [
            "low stamina",
            "poor stamina",
            "gets tired",
            "fatigue",
            "dårlig stamina"
        ])) {

            styles.push("Possible Stamina Weakness");

            strategy.push(
                "Arbejd mod kroppen og undgå selv at blive udmattet."
            );

            offense.push(
                "Body Jab, Body Hook og Body Kick."
            );
        }

        // Default strategy

        if (styles.length === 0) {

            styles.push("Ukendt fighter-type");

            strategy.push(
                "Der er ikke nok Game Plan-information til en specifik analyse."
            );

            strategy.push(
                "Brug starten af kampen til at observere modstanderens mønstre."
            );
        }

        if (offense.length === 0) {

            offense.push(
                "Jab, Straight, Body Hook og Low Kick."
            );
        }

        if (defense.length === 0) {

            defense.push(
                "High Block, afstand og kontrolleret Footwork."
            );
        }

        return {
            name,
            styles: [...new Set(styles)],
            strategy: [...new Set(strategy)],
            offense: [...new Set(offense)],
            defense: [...new Set(defense)],
            stamina:
                "Brug korte kombinationer, undgå konstant pres og giv din stamina tid til at regenerere.",
            finish
        };
    }

    // Create safe text elements

    function addText(tag, text) {

        const element = document.createElement(tag);

        element.textContent = text;

        result.appendChild(element);
    }

    function addList(title, items) {

        addText("h3", title);

        const list = document.createElement("ul");

        items.forEach(item => {

            const li = document.createElement("li");

            li.textContent = item;

            list.appendChild(li);
        });

        result.appendChild(list);
    }

    // Display analysis

    function displayAnalysis(data) {

        result.replaceChildren();

        addText("h2", "Fight Analysis");

        addText("p", "Modstander: " + data.name);

        addList("Fighter Type / Tendencies", data.styles);

        addList("Kampstrategi", data.strategy);

        addList("Offensive Moves", data.offense);

        addList("Defensiv strategi", data.defense);

        addText("h3", "Stamina Management");

        addText("p", data.stamina);

        addText("h3", "Finish Strategy");

        addText("p", data.finish);

        addText(
            "small",
            "Regelbaserede forslag. Kontrollér Game Plan og tilgængelige moves i UFC 5."
        );

        result.hidden = false;
    }

    // Analyse button

    button.addEventListener("click", () => {

        const name = opponent.value.trim();
        const gamePlan = tendencies.value.trim();

        if (!name) {

            alert("Indtast modstanderens navn.");

            opponent.focus();

            return;
        }

        const analysis = analyseOpponent(name, gamePlan);

        displayAnalysis(analysis);

        // Save latest analysis locally

        try {

            localStorage.setItem(
                "ufcLastAnalysis",
                JSON.stringify({
                    name,
                    gamePlan
                })
            );

        } catch (error) {

            console.warn("Lokal lagring er ikke tilgængelig.");
        }

        result.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    // Restore latest analysis

    try {

        const saved = localStorage.getItem("ufcLastAnalysis");

        if (saved) {

            const data = JSON.parse(saved);

            if (
                typeof data.name === "string" &&
                typeof data.gamePlan === "string"
            ) {

                opponent.value = data.name;
                tendencies.value = data.gamePlan;

                displayAnalysis(
                    analyseOpponent(data.name, data.gamePlan)
                );
            }
        }

    } catch (error) {

        console.warn("Kunne ikke indlæse tidligere analyse.");
    }

});
