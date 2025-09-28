const countSpan = document.getElementById('count');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const clearBtn = document.getElementById('clear');
const errorMsg = document.getElementById('error');

incrementBtn.addEventListener('click', () => {
    let count = parseInt(countSpan.innerText);
    count++;
    countSpan.innerText = count;

    if(count > 0) clearBtn.style.display = 'inline-block';
    errorMsg.style.display = 'none';
});

decrementBtn.addEventListener('click', () => {
    let count = parseInt(countSpan.innerText);

    if(count > 0){
        count--;
        countSpan.innerText = count;

        if(count === 0) clearBtn.style.display = 'none';
        errorMsg.style.display = 'none';
    } else {
        errorMsg.style.display = 'block';
    }
});

clearBtn.addEventListener('click', () => {
    countSpan.innerText = 0;
    clearBtn.style.display = 'none';
    errorMsg.style.display = 'none';
});
