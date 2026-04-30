function change(){
  setTimeout(() => {
    const h1 = document.querySelector('h1');
    h1.style.display = 'block';
  }, 2000);
}

change();
