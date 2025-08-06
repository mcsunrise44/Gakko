const btn = document.querySelector('#Btn');
btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    if(btn.textContent === 'ダークモードに変更'){
        btn.textContent = 'ライトモードに変更';
        console.log('Button clicked');
    }
    else{
        btn.textContent = 'ダークモードに変更';
        console.log('Button clicked');
    }
});