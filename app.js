

const loadAllDrinks = () => {
    fetch('https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a')
        .then(response => response.json())
        .then(data => {
            // console.log(data);
            displayDrinks(data.drinks);
        });

};
const drinkContainer = document.getElementById('drink-container');

const displayDrinks = (drinks) => {
    // console.log(drinks);

    drinks.forEach(drink => {
        // console.log(drink)
        const div = document.createElement('div');
        div.classList.add('col-md-4');
        div.innerHTML = `
  
    <div class="card h-100">
        <img src="${drink.strDrinkThumb}" class="card-img-top" alt="${drink.strDrink} ">
        <div class="card-body">
        <h5 class="card-title "><strong>Name:</strong> ${drink.strDrink}</h5>
            <p class="card-text "><strong>Category:</strong> ${drink.strCategory}</p>
            <p class="card-text "><strong>Instructions:</strong>${drink.strInstructions.slice(0, 15)}...</p>
        </div>
        <div class="d-flex gap-3 mt-1 ps-3 pb-3">
           <button 
            onclick="addToCart('${drink.idDrink}','${drink.strDrink}','${drink.strDrinkThumb}',this)"
            class="btn btn-success"
            ${addedDrinksId.includes(drink.idDrink) ? 'disabled' : ''}>
            ${addedDrinksId.includes(drink.idDrink) ? 'Added to Group' : 'Add to Group'}
            </button>
            <button onclick="showDetails('${drink.idDrink}')"  class="btn btn-primary">Details</button>
        </div>
    </div>


        `;
        drinkContainer.appendChild(div);
    });
};

let sl_nb = 0;
let addedDrinksId = [];
const addToCart = (id, name, imag, bton) => {
    // console.log(name);
    // 7 er beshi hole 
    if (addedDrinksId.includes(id)) {
        bton.innerText = 'Added to Group';
        bton.disabled = true;
        return;
    }
    if (sl_nb >= 7) {
        alert('7 tar beshi khele somossa hoye jabe!');
        return;
    }

    addedDrinksId.push(id);
    sl_nb++;

    bton.innerText = 'Added to Group';
    bton.disabled = true;

    const cartItem = document.getElementById('selected-drinks');
    const tr = document.createElement('tr');
    tr.innerHTML = `
    
    <td>${sl_nb}</td>
    <td>
        <img src="${imag}"style="width:50px;border-radius: 100%;" alt="">
    </td>
    <td>${name}</td>
    `;
    cartItem.appendChild(tr);

    const total = document.getElementById('drink-count');
    total.innerText = sl_nb;

};


const showDetails = (id) => {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then(response => response.json())
        .then(data => {
            // console.log(data.drinks);
            const drink = data.drinks[0];

            const modael_body = document.getElementById('modal-body');
            modael_body.innerHTML = `
            <img src="${drink.strDrinkThumb}" class="img-fluid rounded mb-3" alt="${drink.strDrink}">

            <h5>${drink.strDrink}</h5>
            <p><strong>Category:</strong> ${drink.strCategory}</p>
            <p><strong>Alcoholic:</strong> ${drink.strAlcoholic}</p>
            <p><strong>Glass:</strong> ${drink.strGlass}</p>
            <p><strong>Instructions:</strong> ${drink.strInstructions}</p>

            `;
            const modal = new bootstrap.Modal(document.getElementById('drinkModal'));
            modal.show();
        });
};



const src_btn = document.getElementById('search-btn');
src_btn.addEventListener('click', () => {

    const searchInput = document.getElementById('search-input').value.trim();
    if (searchInput == '') {
        alert('Please entar a drink name!...');
        return;
    }
    // console.log(searchImput);
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchInput}`)
        .then(response => response.json())
        .then(data => {
            // console.log(data.drinks);
            drinkContainer.innerHTML = '';
            if (data.drinks) {
                displayDrinks(data.drinks);

            }
            else {
                drinkContainer.innerHTML = '<h4 class="text-center text-danger">Sorry! No Drinks Found</h4>'
            }
        })
})

loadAllDrinks();