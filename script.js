// const textFiled=document.querySelector('.text-style')
// const caseShow=document.querySelector('.case-show')
// textFiled.addEventListener('input',()=>{
//     caseShow.innerText=textFiled.value
// })

const textFiled = document.querySelector('.text-style');
const caseShow = document.querySelectorAll('.case-show');

textFiled.addEventListener('input', () => {
    const text = textFiled.value;

    caseShow.forEach((element, index) => {
        switch (index) {
            case 0: // lower case
                element.innerText = text.toLowerCase();
                break;
            case 1: // UPPER CASE
                element.innerText = text.toUpperCase();
                break;
            case 2: // camelCase
                element.innerText = toCamelCase(text);
                break;
            case 3: // PascalCase
                element.innerText = toPascalCase(text);
                break;
            case 4: // snake_case
                element.innerText = text.replace(/\s+/g, '_').toLowerCase();
                break;
            case 5: // SCREAMING_SNAKE_CASE
                element.innerText = text.replace(/\s+/g, '_').toUpperCase();
                break;
            case 6: // kebab-case
                element.innerText = text.replace(/\s+/g, '-').toLowerCase();
                break;
            case 7: // Train-Case
                element.innerText = toTrainCase(text);
                break;
            case 8: // Title Case
                element.innerText = toTitleCase(text);
                break;
        }
    });
});

// Helper functions
function toCamelCase(str) {
    return str
        .toLowerCase()
        .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) =>
            index === 0 ? word.toLowerCase() : word.toUpperCase()
        )
        .replace(/\s+/g, '');
}

function toPascalCase(str) {
    return str
        .replace(/\w\S*/g, word =>
            word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .replace(/\s+/g, '');
}

function toTrainCase(str) {
    return str
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join('-');
}

function toTitleCase(str) {
    return str
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}