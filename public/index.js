function add(obj){
    let createdDate = new Date(obj.createdAt);
    let now = new Date();
    let hoursPassed = (now - createdDate) / (1000 * 60 * 60) |0;
    let returnDate = new Date(createdDate.getTime() + 60 * 60 * 1000);
    let ele = document.createElement('li')
    let bookname = document.createElement('p')
    bookname.innerHTML = `Book Name : ${obj.bookName}`
    let taken = document.createElement('p')
    taken.innerHTML = `Book taken at : ${createdDate.toLocaleString()}`
    let retur = document.createElement('p')
    retur.innerHTML = `return at : ${returnDate.toLocaleString()}`
    let fine = document.createElement('p')
    fine.innerHTML = `Current Fine : ₹${hoursPassed * 10}`
    let pay = document.createElement('button')
    pay.addEventListener('click', async () => {
        const now = new Date();
        const hoursPassedNow = (now - createdDate) / (1000 * 60 * 60);
        const fineAmount = Math.floor(hoursPassedNow) * 10;

        ele.innerHTML = "";
        const due = document.createTextNode(`Fine : ₹${fineAmount}`);

        const submit = document.createElement('button');
        submit.innerHTML = "Pay";
        submit.addEventListener('click', async () => {
            try {
                await axios.delete(`/active/${obj.id}`);
                let r = await axios.post('/history', {
                    id: obj.id,
                    bookName: obj.bookName,
                    fine: fineAmount,
                });
                fun(r.data);
                document.querySelector('.active').removeChild(ele);
            } catch (e) {
                console.log(e);
            }
        });

        const cancel = document.createElement('button');
        cancel.innerHTML = "Cancel";
        cancel.addEventListener('click', () => {
            ele.innerHTML = "";
            ele.appendChild(bookname);
            ele.appendChild(taken);
            ele.appendChild(retur);
            ele.appendChild(fine);
            ele.appendChild(pay);
        });

        ele.appendChild(due);
        ele.appendChild(submit);
        ele.appendChild(cancel);
    });

    pay.innerHTML = 'Return'
    ele.appendChild(bookname)
    ele.appendChild(taken)
    ele.appendChild(retur)
    ele.appendChild(fine)
    ele.appendChild(pay)
    document.querySelector('.active').appendChild(ele)

}
function fun(obj)
{
    let ele = document.createElement('li')
    let bookname = document.createElement('p')
    bookname.innerHTML = `Book Name : ${obj.bookName}`
    let retur = document.createElement('p')
    retur.innerHTML = `Returned at : ${new Date(obj.createdAt).toLocaleString()}`
    let fine = document.createElement('p')
    fine.innerHTML = `Fine : ₹${obj.fine}`
    ele.appendChild(bookname)
    ele.appendChild(retur)
    ele.appendChild(fine)
    document.querySelector('.history').appendChild(ele)
}
window.addEventListener('load',async (event)=>{
    event.preventDefault()
    try
    {
        let activeBooks = await axios.get('/active')
        for(let x of activeBooks.data)
        {
            add(x)
        }
        let history = await axios.get('/history')
        console.log(history.data)
        for(let x of history.data)
        {
            fun(x)
        }
    }
    catch(e)
    {
        console.log(e)
    }
})
document.querySelector('form').addEventListener('submit',async (event)=>{
    event.preventDefault()
    try
    {
        let bookName = event.target.book.value
        let r = await axios.post('/active',{
            bookName : bookName 
        })
        document.querySelector('form').reset()
        alert(`book ${bookName} added . you have to return it in a hour...`)
        add(r.data)
    }
    catch(e)
    {
        console.log(e)
    }
})