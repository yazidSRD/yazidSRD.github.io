const style = document.createElement('style');
document.head.appendChild(style);

const sheet = style.sheet;

export function AddStyle(selector) {
    const index = sheet.insertRule(`${selector} {}`);

    return sheet.cssRules[index].style;
}