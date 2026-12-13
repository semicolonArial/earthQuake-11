function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function sample(list) {
  return list[Math.floor((Math.random()*list.length))];
}

function clamp(num, min, max) {
  return num <= min
    ? min
    : num >= max
      ? max
      : num
}
function lerp(from, to, speed=0.01, min=0.01) {
  const diff = from - to;
  if (Math.abs(diff) > min) {
    from -= diff*speed;
  } else return to
  return from;
}

function img(src, dir = "img/") {
  const img = new Image();
  img.src = dir + src;
  return img;
}
function vid(src, dir = "vid/") {
  const vid = document.createElement("video");
  vid.src = dir + src;
  return vid;
}
function snd(src, dir = "audio/") {
  const snd = document.createElement("audio");
  snd.src = dir + src;
  return snd;
}
function toCanvas(img) {
  const v = new OffscreenCanvas(img.naturalWidth, img.naturalHeight);
  const vtx = v.getContext("2d");
  vtx.drawImage(img, 0, 0, v.width, v.height);
  return v;
}
