const achievements = [
    { year: 2023, title: "VEX IQ Season Opener", preview: "Teamwork Champion Award", desc: "VEX IQ robotics competition focused on teamwork and autonomous robot challenges.", link: "https://www.vexrobotics.com/viqc" },
    { year: 2023, title: "VEX IQ Nationals", preview: "Nationals Invitation", desc: "VEX IQ robotics competition focused on teamwork and autonomous robot challenges.", link: "https://www.vexrobotics.com/viqc" },
    { year: 2023, title: "VRC Nationals", preview: "Nationals Invitation", desc: "The VEX Robotics Competition where teams design and build robots for engineering-based games.", link: "https://www.vexrobotics.com/v5" },
    { year: 2023, title: "FLL Macquarie Qualifier", preview: "Core Values 2nd Place", desc: "FIRST Lego League robotics competition combining innovation projects and robot missions.", link: "https://www.firstlegoleague.org" },
    { year: 2023, title: "FLL Nationals", preview: "Nationals Invitation", desc: "National level of the FIRST Lego League robotics competition.", link: "https://www.firstlegoleague.org" },
    { year: 2023, title: "FTC Participation", preview: "Competition Participant", desc: "FIRST Tech Challenge robotics competition building advanced robots.", link: "https://www.firstinspires.org/robotics/ftc" },

    { year: 2024, title: "VEX V5RC Nationals", preview: "Nationals Invitation", desc: "Advanced robotics competition where teams build robots for strategic games.", link: "https://www.vexrobotics.com/v5" },
    { year: 2024, title: "FLL Wollongong Qualifier", preview: "Robot Game 1st Place", desc: "Regional FIRST Lego League robotics tournament.", link: "https://www.firstlegoleague.org" },
    { year: 2024, title: "FLL Nationals", preview: "Nationals Invitation", desc: "Top FIRST Lego League teams compete nationally.", link: "https://www.firstlegoleague.org" },
    { year: 2024, title: "FLL Asia Pacific", preview: "World Invitation", desc: "Asia-Pacific international FIRST Lego League championship.", link: "https://www.firstlegoleague.org" },
    { year: 2024, title: "Botball International", preview: "Outstanding Rookie Award", desc: "Autonomous robotics programming competition.", link: "https://www.botball.org" },

    { year: 2024, title: "Botball Defense Record", preview: "Highest Rookie Defense Score", desc: "Highest defense score in the rookie bracket at Botball International.", link: "https://www.botball.org" },
    { year: 2024, title: "GCER Conference", preview: "2 Papers Published", desc: "Computing and engineering research conference.", link: "https://www.kipr.org/gcer" },
    { year: 2024, title: "CoderZ", preview: "2nd Place USA", desc: "International robotics coding competition.", link: "https://gocoderz.com" },
    { year: 2024, title: "OUCC", preview: "Round 1 Merit Award", desc: "Programming contest testing algorithmic thinking.", link: "https://amt.edu.au" },
    { year: 2024, title: "Grok NCSS", preview: "Perfect Score HD", desc: "Programming competition focused on computational thinking.", link: "https://groklearning.com" },

    { year: 2024, title: "Grok Web Competition", preview: "Perfect Score HD", desc: "Web development programming competition.", link: "https://groklearning.com" },
    { year: 2024, title: "Math Olympiad", preview: "Top 25%", desc: "Mathematics competition testing advanced problem solving.", link: "https://apsmo.edu.au" },
    { year: 2025, title: "ICO", preview: "Top Score Oceania", desc: "International Cybersecurity Olympiad cybersecurity competition.", link: "https://ico-official.net/" },
    { year: 2025, title: "ICO", preview: "Top 50% Globally - 370 Points", desc: "International Cybersecurity Olympiad cybersecurity competition.", link: "https://ico-official.net/" },
    { year: 2025, title: "FRC DDU", preview: "8th & 11th Place", desc: "FIRST Robotics Competition regional event.", link: "https://www.firstinspires.org/robotics/frc" },

    { year: 2025, title: "AIO", preview: "Gold Medal - 400 Points", desc: "Australian Informatics Olympiad competitive programming contest.", link: "https://aio.edu.au" },
    { year: 2025, title: "PCTC Round 0", preview: "Full Score", desc: "Qualification round of the Perse Coding Team Competition.", link: "https://pctc.perse.co.uk" },
    { year: 2025, title: "PCTC Round 1", preview: "Distinction Top 25%", desc: "Perse Coding Team Competition international contest.", link: "https://pctc.perse.co.uk" },
    { year: 2025, title: "PCTC Round 2", preview: "Distinction Top 25%", desc: "Advanced Perse Coding Team Competition round.", link: "https://pctc.perse.co.uk" },
    { year: 2025, title: "IMC Prosperity 3", preview: "Ranked 81st", desc: "Algorithmic trading challenge by IMC.", link: "https://prosperity.imc.com" },

    { year: 2025, title: "IOAI Selection", preview: "Round 2 Invitation", desc: "International Olympiad in Artificial Intelligence selection round.", link: "https://ioai.org.au/" },
    { year: 2025, title: "AMC", preview: "Distinction Top 4%", desc: "Australian Mathematics Competition.", link: "https://www.amt.edu.au" },
    { year: 2026, title: "Battlecode", preview: "Top 25 High School", desc: "MIT AI programming strategy competition.", link: "https://battlecode.org" },
    { year: 2026, title: "PCTC Round 0", preview: "Full Score", desc: "Qualification round of the Perse Coding Team Competition.", link: "https://pctc.perse.co.uk" },
    { year: 2026, title: "PCTC Round 1", preview: "9/10 Questions", desc: "Competitive programming contest.", link: "https://pctc.perse.co.uk" },
    
    { year: 2026, title: "PCTC Round 2", preview: "Top 3 globally", desc: "Competitive programming contest.", link: "https://pctc.perse.co.uk" },
    { year: 2026, title: "FRC Southern Cross Regionals", preview: "4th place alliance knockouts", desc: "FIRST Robotics Competition regional event.", link: "https://www.firstinspires.org/robotics/frc" },
    { year: 2026, title: "Software Engineering Acceleration Offer", preview: "Offered accelerated software engineering HSC course at NBHS", desc: "HSC course", link: "https://curriculum.nsw.edu.au/learning-areas/tas/software-engineering-11-12-2022/overview" },
    { year: 2026, title: "AIO", preview: "Silver Medal - 500 Points", desc: "500 out of 600 points in the Australian Informatics Olympiad competitive programming contest.", link: "https://aio.edu.au"},
    { year: 2026, title: "UNSW Battlecode Sprint 1", preview: "Round of 32 - 979 Teams", desc: "Reached the Round of 32 with WeLikCoding in the UNSW Battlecode 2026 Sprint 1 tournament.", link: "https://battlecode.au" },
    
    { year: 2026, title: "Cambridge Battlecode Autumn Sprint 1", preview: "Quarterfinalists - 601 Teams", desc: "Reached the quarterfinals of Cambridge Battlecode Autumn 2026 Sprint 1 as a member of Tartarus (renamed to Olympus).", link: "https://2026a.battlecode.co.uk/game/team/59f5706f-16db-4ae0-bb3f-deadb41cdc50" },
    { year: 2026, title: "Cambridge Battlecode Autumn Sprint 2", preview: "Round of 32 - 692 Teams", desc: "Reached the round of 32 in Cambridge Battlecode Autumn 2026 Sprint 2 as a member of Olympus.", link: "https://2026a.battlecode.co.uk/game/team/59f5706f-16db-4ae0-bb3f-deadb41cdc50" },
    { year: 2026, title: "Cambridge Battlecode Autumn Sprint 3", preview: "Round of 32 - 713 Teams", desc: "Reached the round of 32 in Cambridge Battlecode Autumn 2026 Sprint 3 as a member of Olympus.", link: "https://2026a.battlecode.co.uk/game/team/59f5706f-16db-4ae0-bb3f-deadb41cdc50" },
    { year: 2026, title: "AIOI", preview: "300/400 Points - Round 2", desc: "Scored 300 out of 400 points in Round 2 of the Australian Informatics Olympiad Invitational.", link: "https://aio.edu.au"},
    { year: 2026, title: "AIO School of Excellence", preview: "Attended - ~30 Students", desc: "Selected for and attended the Australian Informatics School of Excellence at ANU in December 2026, with approximately 30 students.", link: "https://orac.amt.edu.au/hub/competitions"},
    
    { year: 2026, title: "AMC", preview: "Distinction Top 4%", desc: "Australian Mathematics Competition.", link: "https://www.amt.edu.au" },
];

const timeline = document.getElementById("timeline");

function renderTimeline() {
    const rows = [];

    for (let i = 0; i < achievements.length; i += 5) {
        rows.push(achievements.slice(i, i + 5));
    }

    rows.forEach((row, rowIndex) => {
        const rowElement = document.createElement("div");
        rowElement.className = "timeline-row";

        const cardsElement = document.createElement("div");
        cardsElement.className = "cards";
        cardsElement.style.gridTemplateColumns = `repeat(${row.length}, 1fr)`;

        const lineElement = document.createElement("div");
        lineElement.className = "line";

        row.forEach((achievement, cardIndex) => {
            const wrapperElement = document.createElement("div");
            wrapperElement.className = "card-wrapper";

            const yearElement = document.createElement("div");
            yearElement.className = "year";
            yearElement.textContent = achievement.year;

            const cardElement = document.createElement("div");
            cardElement.className = "card hidden";
            cardElement.onclick = () => window.open(achievement.link, "_blank");

            cardElement.innerHTML = `
                <h3>${achievement.title}</h3>
                <div class="preview">${achievement.preview}</div>
                <div class="description">${achievement.desc}<br><b>Click to view competition ↗︎</b></div>
            `;

            wrapperElement.appendChild(yearElement);
            wrapperElement.appendChild(cardElement);
            cardsElement.appendChild(wrapperElement);

            const progressPosition = ((cardIndex + 0.5) / row.length) * 100;

            const dotElement = document.createElement("div");
            dotElement.className = "dot hidden";
            dotElement.style.left = `${progressPosition}%`;
            lineElement.appendChild(dotElement);

            const connectorElement = document.createElement("div");
            connectorElement.className = "connector hidden";
            connectorElement.style.left = `${progressPosition}%`;
            lineElement.appendChild(connectorElement);

            const baseDelay = rowIndex * 1300;

            setTimeout(() => {
                dotElement.classList.remove("hidden");
                dotElement.classList.add("dot-animate");
            }, baseDelay + 350 + cardIndex * 180);

            setTimeout(() => {
                connectorElement.classList.remove("hidden");
                connectorElement.classList.add("connector-animate");
            }, baseDelay + 550 + cardIndex * 180);

            setTimeout(() => {
                cardElement.classList.remove("hidden");
                cardElement.classList.add("card-animate");
            }, baseDelay + 780 + cardIndex * 180);
        });

        rowElement.appendChild(cardsElement);
        rowElement.appendChild(lineElement);
        timeline.appendChild(rowElement);

        const lineDelay = rowIndex * 1300;
        setTimeout(() => {
            lineElement.classList.add("line-animate");
        }, lineDelay);
    });
}

renderTimeline();