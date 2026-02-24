const btn = document.getElementById('btn');  
 const img = document.createElement('img'); 
 img.src = "icon-plus.svg"; 
    btn.appendChild(img); 
    img.style.width = "20px"; 
    img.style.height = "20px"; 
    btn.addEventListener('click', function() { 
        const gaga = document.getElementById('gaga'); 
        if (img.src.includes('icon-plus.svg')) { 
            img.src = "icon-minus.svg";  
                gaga.style.display = "block";
        } else { 
            img.src = "icon-plus.svg";  
                gaga.style.display = "none";
        } 
    });
 

    const btn2 = document.getElementById('btn2');  
 const img2 = document.createElement('img'); 
 img2.src = "icon-plus.svg"; 
    btn2.appendChild(img2); 
    img2.style.width = "20px"; 
    img2.style.height = "20px"; 
    btn2.addEventListener('click', function() { 
        const gagu = document.getElementById('gagu'); 
        if (img2.src.includes('icon-plus.svg')) { 
            img2.src = "icon-minus.svg";  
                gagu.style.display = "block";
        } else { 
            img2.src = "icon-plus.svg";  
                gagu.style.display = "none";
        } 
    });


      const btn3 = document.getElementById('btn3');  
 const img3 = document.createElement('img'); 
 img3.src = "icon-plus.svg"; 
    btn3.appendChild(img3); 
    img3.style.width = "20px"; 
    img3.style.height = "20px"; 
    btn3.addEventListener('click', function() { 
        const gugu = document.getElementById('gugu'); 
        if (img3.src.includes('icon-plus.svg')) { 
            img3.src = "icon-minus.svg";  
                gugu.style.display = "block";
        } else { 
            img3.src = "icon-plus.svg";  
                gugu.style.display = "none";
        } 
    });


          const btn4 = document.getElementById('btn4');  
 const img4 = document.createElement('img'); 
 img4.src = "icon-plus.svg"; 
    btn4.appendChild(img4); 
    img4.style.width = "20px"; 
    img4.style.height = "20px"; 
    btn4.addEventListener('click', function() { 
        const gugu = document.getElementById('gugu2'); 
        if (img4.src.includes('icon-plus.svg')) { 
            img4.src = "icon-minus.svg";  
                gugu2.style.display = "block";
        } else { 
            img4.src = "icon-plus.svg";  
                gugu2.style.display = "none";
        } 
    });