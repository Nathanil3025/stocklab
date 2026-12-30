/* 00-boot.js - deteksi HP (skala tampilan), harus jalan paling awal di <head> */
(function(){try{var d=document.documentElement,sw=screen.width,iw=innerWidth;if(matchMedia('(pointer:coarse)').matches&&sw<=820&&iw>=sw*1.35){var k=iw/sw;d.classList.add('mob');d.style.setProperty('--vw',sw/100+'px');d.style.setProperty('--vh',innerHeight/k/100+'px');d.style.zoom=k}}catch(e){}})()
