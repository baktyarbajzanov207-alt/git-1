const list=document.querySelector('#list')  //ID LIST БОЛГОН ЕЛЕМЕНТ ТАБАТ
const impyts=document.querySelectorAll('input') //
const add=document.querySelector('#add')


const url = 'https://6b22647d41ba3cb43e906362.mockapi.io/baha'
async function getProducts() { //getProducts ТОВАРЛАРДЫ АЛАТ
    try{ //КОДДУ АТКАРАТ
        const res = await fetch(url) // await ЖООПТУ КУТОТ 
        const data=await res.json() //МААЛЫМАТ JSON ФОРМАТЫНА ОТКОРОТ.
        console.log(data); 
        showProducts(data)
        

    } catch(err)  {
        console.log(err); //КАТА ЧЫКСА КОНСОЛГО ЧЫГАРАТ 
        
    }

}
getProducts()
function showProducts(arr){  //showProducts ТОВАРЛАРДЫ ЕКРАНГА ЧЫГАРАТ
    for (const pr of arr) {  //АР БИР МААЛЫМАТЫ БИРДЕН АЛАТ
        list.innerHTML+=`   
        <li>
        <h4  onclick=delProduct(${pr.id})>${pr.title}</h4>
        <img src=${pr.image} />
        <button onclick="changeProduct(${pr.id})">Update</button>
        </li>
        `

    }
}
async function delProduct(id) {
    try{ // КОДДУ АТКАРАТ КАТА ЧЫКСА АЙТАТ 
        const res=await fetch(url+'/'+id, { 
            method:'DELETE',  //МААЛЫМАТТЫ ОЧУРОТ.
            headers: {
                'Content-Type': 'application/json' //МААЛЫМАТ JSON ФОРМАТЫНДА ЕКЕНИН БИЛДИРЕТ.
            }
        })
        const data=await res.json() //МААЛЫМАТЫ JSON ФОРМАТЫНА ОТКОРОТ
        console.log(data);
        getProducts()
        
    } catch(err){
        console.log(err); //КАТА ЧЫКСА КОНСОЛГО ЧЫГАРАТ.
        
    }
}

async function changeProduct(id) {
    const inputTitle=prompt("Enter title") //ЖАНЫ АТАЛЫШ 
    const img=prompt("Enter image url")
    const res=await fetch(`${url}/${id}`,{
        method:"PUT", //МААЛЫМАТТЫ ЖАНЫРТАТ ОЗГОРТОТ.
        headers:{
            'Content-type': 'application/json' //МААЛЫМАТ JSON ФОРМАТЫНДА ЕКЕНИН БИЛДИРЕТ.
        },
        body: JSON.stringify({title: inputTitle, image: img})
    })
    const data=await res.json()
    getProducts()
}

async function createProduct(params) {
    const res=await fetch(url, {
        method: "POST",  // ЖАНЫ МААЛЫМАТ КОШОТ.
        headers: {
            'Content-Type': 'application/json' 
        },
        body: JSON.stringify({
            title:impyts[0].value,
            price: impyts[1].value,
            image: impyts[2].value
        })
    })
    const data=await res.json()
    console.log(data);
    getProducts()
}
add.onclick=()=>{
    createProduct()
}