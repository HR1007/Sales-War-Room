let lastNarrow=narrowNow();
window.addEventListener('resize',()=>{const n=narrowNow();if(n!==lastNarrow){lastNarrow=n;if(state.view==='more'&&!n)state.view='products';render()}});
render();
