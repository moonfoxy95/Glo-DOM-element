'use strict'

let DomElement = function (selector, position = 'static') {
  this.selector = selector;
  this.position = position;
  this.width = null;
  this.height = null;
  this.bg = null;
  this.fontSize = null;

  this.createElement = function () {
    let body = document.body;
    let element;
    let [firstSymbol, ...restSymbols] = selector;
    restSymbols = restSymbols.join('');

    if (firstSymbol === '.') {
      element = document.createElement('div');
      element.classList.add(`${restSymbols}`);
      this.width = 100;
      this.height = 100;
      this.bg = 'brown';
      this.fontSize = 30;
    } else if (firstSymbol === '#') {
      element = document.createElement('p');
      element.id = `${restSymbols}`;
      this.width = 50;
      this.height = 50;
      this.bg = 'olive';
      this.fontSize = 20;
    } else {
      console.log('Нужен селектор . или #');
      return;
    }

    element.textContent = 'Это ' + restSymbols;
    element.style.cssText = `
        position: ${this.position};
        width: ${this.width}px;
        height: ${this.height}px;
        background-color: ${this.bg};
        font-size: ${this.fontSize}px;
        display: flex;
        align-items: center;
        text-align: center;
      `;
    body.append(element);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  console.log('DOM загрузился.');

  let myClassObj = new DomElement('.block', 'absolute');
  myClassObj.createElement();
  console.log(myClassObj);

  let myClassElem = document.querySelector('.block');
  document.addEventListener('keydown', function (event) {
    let styles = getComputedStyle(myClassElem);
    let left = parseInt(styles.left);
    let top = parseInt(styles.top);
    if (event.code === 'KeyA') {
      myClassElem.style.left = (left - 10) + 'px';
    } else if (event.code === 'KeyW') {
      myClassElem.style.top = (top - 10) + 'px';
    } else if (event.code === 'KeyD') {
      myClassElem.style.left = (left + 10) + 'px';
    } else if (event.code === 'KeyS') {
      myClassElem.style.top = (top + 10) + 'px';
    }
  });
})

let myPObj = new DomElement('#best');
myPObj.createElement();
console.log(myPObj);

myPObj.height = 500;