const cards = document.querySelector(".cards");
let cardHTML = `<div class="card">
    <h1></h1>
</div>`
function template(x){
    return `<div class="card">
        <h3>${x.title}</h3>
        ${x.rank?`<h4>Rank: ${x.rank}</h4>`:""}
        <p>${x.desc}</p>
        <div class="tags">${x.tags.map(X=>`<span class="tag" style="background: ${col[inc.indexOf(X)]};color: ${useWhiteText(col[inc.indexOf(X)])?"#fff":"#000"}">${X.toUpperCase()}</span>`).join("&nbsp;")}</div>
    </div>`
}
let inc = `all, math, cs, csec, mus, robo, hst, ecm, aca, sci, misc, 7th, 8th, 9th`.split(", ");
let col = ['#fff','#3760b6', '#59af17', '#070f44', '#be3232', '#757575', '#d3c909',
    '#bebe6a', '#ff6e0d', '#0eca3a', '#3f3b3b', '#ff0000', '#00ff00', '#0000ff']
function render(){
    let res = ""
    awards.filter(x => {return x.tags.reduce((a,b)=>a+opts[inc.indexOf(b)],0)>0}).map(x => {
        res += template(x);
    });
    cards.innerHTML = res;
}
// *** WCAG 2.0 Luminance formula. Not my code (I did codegolf it, however)
useWhiteText=h=>((m=(h+'').replace('#','').match(/^([0-9a-f])([0-9a-f])([0-9a-f])$|^([0-9a-f]{6})$/i)))&&(.2126*((c=parseInt(m[4]?m[4][0]+m[4][1]:m[1]+m[1],16))/255<=.03928?c/3294:((c/255+.055)/1.055)**2.4)+.7152*((c=parseInt(m[4]?m[4][2]+m[4][3]:m[2]+m[2],16))/255<=.03928?c/3294:((c/255+.055)/1.055)**2.4)+.0722*((c=parseInt(m[4]?m[4][4]+m[4][5]:m[3]+m[3],16))/255<=.03928?c/3294:((c/255+.055)/1.055)**2.4)<=.179)

let opts = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
[...document.querySelectorAll('label')].map((x,i) => {
    x.style.background = col[i] + '75';
    x.children[0].addEventListener("click", () => {
        opts[i] = 1 - opts[i];
        render();
    })
});
document.querySelector("#all").addEventListener("click", e => {
    if(document.querySelector("#all").checked){
        opts = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
        [...document.querySelectorAll('input[type=checkbox]')].map(x=>x.checked=true)
    } else {
        opts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        [...document.querySelectorAll('input[type=checkbox]')].map(x=>x.checked=false)
    };
    render()
})

awards = [
    {
        "title": "FBLA Exploring Computer Science Nationals",
        "rank": "3rd",
        "desc": "National winner at Future Business Leaders of America competition at the Exploring Computer Science category. I won 3rd place, earning recognition, a medal, and a $200 cash prize!",
        "tags": ["cs", "ecm", "8th"]
    },
    {
        "title": "MOEMS Lemelson Award",
        "rank": "",
        "desc": "Obtained a full 25/25 score on the MOEMS Mathematics competition. I got a cool prize for it.",
        "tags": ["math", "8th"]
    },
    {
        "title": "NHD States Individual Website",
        "rank": "1st",
        "desc": "I won first for a website I created about the American Indian Wars in the National History Day competition. This was my first year, so I was really excited to qualify to nationals!",
        "tags": ["hst","8th"]
    },
    {
        "title": "WWCTF Community Challenge Winner",
        "rank": "",
        "desc": "I won the WorldWideCTF community challenge award for contributing the most in the competition's community challenge. I got a LetsDefend Voucher :)",
        "tags": ["csec", "cs", "8th"]
    },
    {
        "title": "UALR GenCyber CTF Competition",
        "rank": "1st",
        "desc": "Carried our team to first by solving 90% of all the challenges (LOL) in the local CTF competition at UALR's summer camp.",
        "tags": ["cs", "csec", "8th"]
    },
    {
        "title": "MATHCOUNTS States",
        "rank": "5th",
        "desc": "I competed at MATHCOUNTS states, and got 5th place. Although this was a major award that I was proud of, I regret reading a 2pt easy question wrong, ending up 1 point behind going to nats :(",
        "tags": ["math", "8th"]
    }
];

render();