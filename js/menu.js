const menu = document.querySelector('#menu');

const lists = [
    {
        name: 'ドリップコーヒー',
        img: 'hot-coffee.png',
        price: 500,
    },
    {
        name: 'カフェオレ',
        img: 'ice-cafe-au-lait.png',
        price: 550,
    },
];

for(let i = 0; i < lists.length; i++){
    const {name, img, price} = lists[i];
    const content = `<div><img src="img/${img}" alt=""><h3>${name}</h3><p>￥${price}</p></div>`;
    menu.insertAdjacentHTML('beforeend',content);
}
console.log(menu);