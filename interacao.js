

function clickMenu() {
    if (menu.style.display == 'block') {menu.style.display = 'none'}
    else {menu.style.display = 'block'}
}

function error () {
    window.alert('Estará Disponivel Brevemente')
 }

let count = 1;
document.getElementById("radio1").checked = true;

setInterval(function() {
  nextImage();
}, 3000);

function nextImage() {
  count++;
  if (count > 4) {
    count = 1;
  }
  document.getElementById("radio" + count).checked = true;
}

