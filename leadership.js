const nowYear = d =>
    d.getFullYear() + (d - new Date(d.getFullYear(), 0)) /
    (new Date(d.getFullYear() + 1, 0) - new Date(d.getFullYear(), 0));

function year_to_percent(year) {
    return Math.max(Math.min((nowYear(new Date()) - year) /
        (nowYear(new Date()) - 2022), 1), 0) * 100;
}

[...document.querySelectorAll("[year]")].map(x => {
    x.style.top = year_to_percent(parseFloat(x.getAttribute("year"))) + "%";
})
let a = document.querySelector(".anchor");
let leadership = [
    // [side (left,right), rows away, start year, end year, title/desc]
    [1, 1, 0.25, 1.45, "rgba(55, 96, 182, 0.46)", "VEX IQ Team Captain", "VEX IQ Slapshot Team Captain for Team 56534A\nWe got to eliminations on our competition, which was pretty good for a team which didn't know anything about VEX"],
    [1, 0, 3.5, 4.5, "rgba(55, 96, 182, 0.46)", "Cybersecurity Club President", "President of competitive CTF team"],
    [1, 1, 3.5, 4.55, "#ff57578f", "72202Z Co-captain", "Lead the team to win 8 awards and counting, as the strategist, programmer, notebooker, co-builder, and researcher"],
    [0, 0, 2.5, 3.5, "#9542cdd3", "Quiz Bowl Co-captain", "\nCo-captain for teams in PVMS' quiz bowl team"],
    [1, 1, 1.5, 3.45, "#ff57578f", "49959Z Co-captain", "Lead the team to win 10 awards in the season, as the strategist, programmer, notebooker, co-builder, and researcher. We even triple crowned at states and went to nationals!"],
    [0, 1, 2.15, 3.45, "#ffff009a", "BSA Scribe", "Recorded events and notebooked information for our Boy scouts troop 335"],
    [0, 0, 1.15, 2.45, "#d6ca3f8a", "Toastmasters Secretary", "Secretary of a Gavel Club (youth) Toastmasters speech club. I planned and documented meetings, ensured everyone was on the same page, etc"],
    [0, 0, 3.55, 4.5, "#151dff8c", "DECA Team Captain", "Leading a DECA team to ICDC"],
    [1, 0, 2.3, 3.45, "#36d77eff", "NJHS Advisory Council", "Adviser and speaker for our NJHS chapter at Pinnacle View Middle School"],
    [1, 0, 0.35, 1.7, "#2cc2d9ff", "STEAM Museum AI Project Leader", "Lead our team throughout the school year to research and learn about AI to create a project about it to teach others at the STEAM museum."],
];
i = 0;
let curtime = nowYear(new Date()) - 2022;
for (x of leadership) {
    a.innerHTML += `<div class="annotation ${["left", "right"][x[0]]}" id="${i}"
                style="top:${year_to_percent(2022 + x[3])}%;bottom:${100 - year_to_percent(2022 + x[2])}%;${x[0] ? "left" : "right"}:${180*x[1] + (x[0] ? 60 : 15)}px;background:${x[4]};${x[3]>curtime?"border-top:none;border-top-left-radius:0;border-top-right-radius:0;":""}">
                <p style="text-align:center;width:100%;">${x[5]}</p>
            </div>`; i++
}
for (y in leadership) {
    let ele = document.getElementById(y);
    ele.addEventListener("click", e => {
        swal({ title: leadership[Number(ele.id)][5], text: "   " + leadership[Number(ele.id)][6], icon: "info" })
    })
}