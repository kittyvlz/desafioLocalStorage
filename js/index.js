let button = document.getElementById('buttonText');
let input = document.getElementById('inputText');
button.addEventListener('click', () => {
    localStorage.setItem('text', input.value);
    input.value = '';
    alert ('Text saved!');

});



