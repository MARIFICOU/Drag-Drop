let btn = document.getElementById('btn');
let inp = document.getElementById('inp');
let boxes = document.querySelectorAll('.box');
let drag = null;

btn.onclick = function() {
    if (inp.value.trim() !== '') {
        boxes[0].innerHTML += `
        <p class="item" draggable="true">${inp.value}</p>
        `;
        inp.value = '';
    }
    dragItem();
}
function dragItem() {
    let items = document.querySelectorAll('.item');
    items.forEach(item => {
        item.ondragstart = function() {
            drag = item;
            item.style.opacity = .5;
        }
        console.log('hi')
        item.ondragend = function() {
            item.style.opacity = 1;
            drag = null;
        }
        boxes.forEach(box => {
            box.ondragover = function(e) {
                e.preventDefault();
                this.style.background = '#090';
                this.style.color = '#d1c9c9';

            }
            box.ondragleave = function() {
                this.style.background = '#d1c9c9';
                this.style.color = '#000';
                this.style.transition = '0.3s';
            }
            box.ondrop = function() {
                this.append(drag);
                this.style.background = '#d1c9c9';
                this.style.color = '#000';
            }
        })
    }   
)};