
function createDomElement(tagName, textContent, container) {
    const element = document.createElement(tagName);
    element.textContent = textContent;
    container.appendChild(element);
    return element;
}


function setUserInfoCookie(key, value) {
    const encodedValue = encodeURIComponent(`${key}=${value}`);
    const expires = new Date();
    expires.setTime(expires.getTime() + 10000); // 10 секунд
    document.cookie = `userInfo=${encodedValue}; expires=${expires.toUTCString()}; path=/`;
    console.log(`Cookie 'userInfo' successfully set with key: ${key}, value: ${value}`);
}


function saveUserInfo(key, value) {
    sessionStorage.setItem(key, value);
    console.log(`Saved ${key}: ${value}`);
}

function getUserInfo(key) {
    const value = sessionStorage.getItem(key);
    console.log(`Retrieved ${key}: ${value}`);
    return value;
}


document.addEventListener('DOMContentLoaded', () => {
    // Демонстрация функции createDomElement
    const container = document.getElementById('container');
    const newParagraph = createDomElement('p', 'This paragraph has been added dynamically!', container);
    const newHeading = createDomElement('h2', 'Hello, World!', container);


    setUserInfoCookie('language', 'en');


    saveUserInfo('username', 'JohnDoe');
    const username = getUserInfo('username');
    console.log(`Retrieved username: ${username}`);
});