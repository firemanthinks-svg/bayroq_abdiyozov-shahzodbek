let flag = document.querySelector('.bayro')
let txt = document.querySelector('.txt')

let isOpen = false

flag.addEventListener('click', function () {
    if (isOpen) {
        txt.classList.remove('show')
        txt.textContent = ""
        isOpen = false
    } else {
        txt.textContent = "Oʻzbekiston bayrog‘i — osmon rang, oq va yashil ranglar hamda yarim oy va yulduzlar orqali tinchlik, poklik va milliy birlikni ifodalaydi."
        txt.classList.add('show')
        isOpen = true
    }
})