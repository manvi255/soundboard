let d = new Audio("sounds/dog.mp3");
let c = new Audio("sounds/clap.mp3");
let p = new Audio("sounds/pop.mp3");
let l = new Audio("sounds/laugh.mp3");

let sfx = {
  dog: d,
  clap: c,
  pop: p,
  laugh: l
};

let v = 0.8;

let ks = Object.keys(sfx);
for (let i = 0; i < ks.length; i++) {
  sfx[ks[i]].volume = v;
}

let btn = document.querySelectorAll(".btn");
let vs = document.getElementById("vol");
let m = document.getElementById("mute");

vs.value = v;

let off = false;
let prev = v;

btn.forEach(function (b) {
  b.addEventListener("click", function () {
    let nm = b.dataset.sound;
    let snd = sfx[nm];
    if (snd) {
      snd.currentTime = 0;
      snd.play();
    }
  });
});

vs.addEventListener("input", function () {
  let nv = Number(vs.value);
  v = nv;

  let list = Object.keys(sfx);
  for (let i = 0; i < list.length; i++) {
    sfx[list[i]].volume = nv;
  }

  if (nv > 0) {
    m.classList.remove("active");
    m.textContent = "Mute";
    off = false;
  }
});

m.addEventListener("click", function () {
  if (!off) {
    prev = v;
    vs.value = 0;

    let a = Object.keys(sfx);
    for (let i = 0; i < a.length; i++) {
      sfx[a[i]].volume = 0;
    }

    m.textContent = "Unmute";
    m.classList.add("active");
    off = true;

  } else {
    vs.value = prev;

    let a2 = Object.keys(sfx);
    for (let i = 0; i < a2.length; i++) {
      sfx[a2[i]].volume = prev;
    }

    m.textContent = "Mute";
    m.classList.remove("active");
    off = false;
  }
});
