// const countriesContainer = document.querySelector('.countries-container')



// const filterByRegion=document.querySelector('.filter-by-region')




//   function renderCountries(data){
//     countriesContainer.innerHTML = '';
    
//     data.forEach((country)=>{
//         // console.log(country)
        
//         console.log(country.flags.svg);

        
// const countryCard=document.createElement('a')

// countryCard.classList.add('country-card')

// countryCard.href=`./country.html?name=${country.name.common} `



// countryCard.innerHTML= `
//  <img src="${country.flags.svg}" alt="flag"/>

//               <div class="card-text">
//                   <h3 class="card-title">${country.name.common}</h3>
//                 <p><b>Population:</b>${country.population.toLocaleString('en-IN') }</p>
//                 <p><b>Region:</b>${country.region}</p>
//                 <p><b>Capital:</b>${country.capital?.[0]}</p>

//               </div>
//               ` 


           

// countriesContainer.append(countryCard)


         
//     })

//   }

// // Create and display 8 shimmer cards to act as placeholders
// for (let i = 0; i < 8; i++) {
//     const shimmerCard = document.createElement('div');
//     shimmerCard.classList.add('shimmer-card');
//     shimmerCard.innerHTML = `
//         <div class="shimmer-img"></div>
//         <div class="shimmer-text">
//             <div class="shimmer-line"></div>
//             <div class="shimmer-line"></div>
//             <div class="shimmer-line"></div>
//         </div>
//     `;
//     countriesContainer.append(shimmerCard);
// }


// fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,subregion,population,flags')
//   .then((res) => res.json())
//   .then((renderCountries)=>{

   

//   })



//   filterByRegion.addEventListener('change',(e)=>{
    

// fetch(`https://restcountries.com/v3.1/region/${e.target.value}`)  .then((res) => res.json())
//   .then((data)=>{
//     countriesContainer.innerHTML=''

//    countriesContainer.innerHTML = '';
    
//     data.forEach((country)=>{
//         // console.log(country)
        
//         console.log(country.flags.svg);

        
// const countryCard=document.createElement('a')

// countryCard.classList.add('country-card')

// countryCard.href=`./country.html?name=${country.name.common} `



// countryCard.innerHTML= `
//  <img src="${country.flags.svg}" alt="flag"/>

//               <div class="card-text">
//                   <h3 class="card-title">${country.name.common}</h3>
//                 <p><b>Population:</b>${country.population.toLocaleString('en-IN') }</p>
//                 <p><b>Region:</b>${country.region}</p>
//                 <p><b>Capital:</b>${country.capital?.[0]}</p>

//               </div>
//               ` 


           

// countriesContainer.append(countryCard)


         
//     })

//   })


//   })


// //   function renderCountries(data){
// //     countriesContainer.innerHTML = '';
    
// //     data.forEach((country)=>{
// //         // console.log(country)
        
// //         console.log(country.flags.svg);

        
// // const countryCard=document.createElement('a')

// // countryCard.classList.add('country-card')

// // countryCard.href=`./country.html?name=${country.name.common} `



// // countryCard.innerHTML= `
// //  <img src="${country.flags.svg}" alt="flag"/>

// //               <div class="card-text">
// //                   <h3 class="card-title">${country.name.common}</h3>
// //                 <p><b>Population:</b>${country.population.toLocaleString('en-IN') }</p>
// //                 <p><b>Region:</b>${country.region}</p>
// //                 <p><b>Capital:</b>${country.capital?.[0]}</p>

// //               </div>
// //               ` 


           

// // countriesContainer.append(countryCard)


         
// //     })

// //   }



// const countriesContainer = document.querySelector('.countries-container');
// const filterByRegion = document.querySelector('.filter-by-region');


// const searchInput=document.querySelector('.search-container input') 

// const themeChanger=document.querySelector('.theme-changer')


// const themeText = document.querySelector('.theme-text');

// let allCountriesData;





// const savedTheme=localStorage.getItem('theme');
// if(savedTheme==='dark'){
//   document.body.classList.add('dark');
//   if(themeText)themeText.innerText='Light Mode';
// }
// else{
//   document.body.classList.remove('dark');
//   if(themeText)themeText.innerText='Dark Mode';
// }


// themeChanger.addEventListener('click',()=>{
//   document.body.classList.toggle('dark');

//   if(document.body.classList.contains('dark')){
//     localStorage.setItem('theme','dark');
//     themeText.innerText='Light Mode';
//   }
// else{
//   localStorage.setItem('theme','Light');
//   if(themeText)themeText.innerText='Dark Mode';




//   }
// });
// function renderCountries(data) {
//   countriesContainer.innerHTML = ''; 

//   data.forEach((country) => {
//     const countryCard = document.createElement('a');
//     countryCard.classList.add('country-card');
//     countryCard.href = `./country.html?name=${country.name.common}`;

//     countryCard.innerHTML = `
//       <img src="${country.flags.svg}" alt="flag"/>
//       <div class="card-text">
//         <h3 class="card-title">${country.name.common}</h3>
//         <p><b>Population:</b> ${country.population.toLocaleString('en-IN')}</p>
//         <p><b>Region:</b> ${country.region}</p>
//         <p><b>Capital:</b> ${country.capital?.[0] || 'N/A'}</p>
//       </div>
//     `;
//     countriesContainer.append(countryCard);
//   });
// }


// for (let i = 0; i < 8; i++) {
//   const shimmerCard = document.createElement('div');
//   shimmerCard.classList.add('shimmer-card');
//   shimmerCard.innerHTML = `
//     <div class="shimmer-img"></div>
//     <div class="shimmer-text">
//       <div class="shimmer-line"></div>
//       <div class="shimmer-line"></div>
//       <div class="shimmer-line"></div>
//     </div>
//   `;
//   countriesContainer.append(shimmerCard);
// }


// fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,subregion,population,flags')
//   .then((res) => res.json())
//   .then((data) => {

//     renderCountries(data);
//     allCountriesData=data
//   });

// filterByRegion.addEventListener('change', (e) => {
//   fetch(`https://restcountries.com/v3.1/region/${e.target.value}`)
//     .then((res) => res.json())
//     .then((data) => {

//       renderCountries(data);
//     });
// });

// searchInput.addEventListener('input',(e)=>{
//   const filteredCountries=allCountriesData.filter((country)=>country.name.common.toLowerCase().includes(e.target.value.toLowerCase()))

//   renderCountries(filteredCountries)


    
// })



// themeChanger.addEventListener('click',()=>{
//   document.body.classList.toggle('dark');


//   if(document.body.classList.contains('dark')){
//     themeText.innerText='Light Mode';

//   }

//   else{
//     themeText.innerText='Dark Mode;'
//   }
// })




const countriesContainer = document.querySelector('.countries-container');
const filterByRegion = document.querySelector('.filter-by-region');
const searchInput = document.querySelector('.search-container input');
const themeChanger = document.querySelector('.theme-changer');
const themeText = document.querySelector('.theme-text');

let allCountriesData;


function applyTheme(){
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark');
  if (themeText) themeText.innerText = 'Light Mode';
} else {
  document.body.classList.remove('dark');
  if (themeText) themeText.innerText = 'Dark Mode';
}
}


applyTheme();

window.addEventListener('pageshow',applyTheme)


themeChanger.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
    if (themeText) themeText.innerText = 'Light Mode';
  } else {
    localStorage.setItem('theme', 'light');
    if (themeText) themeText.innerText = 'Dark Mode';
  }
});


function renderCountries(data) {
  countriesContainer.innerHTML = '';
  data.forEach((country) => {
    const countryCard = document.createElement('a');
    countryCard.classList.add('country-card');
    countryCard.href = `./country.html?name=${country.name.common}`;
    countryCard.innerHTML = `
      <img src="${country.flags.svg}" alt="${country.name.common} Flag"/>
      <div class="card-text">
        <h3 class="card-title">${country.name.common}</h3>
        <p><b>Population:</b> ${country.population.toLocaleString('en-IN')}</p>
        <p><b>Region:</b> ${country.region}</p>
        <p><b>Capital:</b> ${country.capital?.[0] || 'N/A'}</p>
      </div>
    `;
    countriesContainer.append(countryCard);
  });
}

fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,subregion,population,flags')
  .then((res) => res.json())
  .then((data) => {
    renderCountries(data);
    allCountriesData = data;
  });

filterByRegion.addEventListener('change', (e) => {
  fetch(`https://restcountries.com/v3.1/region/${e.target.value}`)
    .then((res) => res.json())
    .then(renderCountries);
});

searchInput.addEventListener('input', (e) => {
  if (allCountriesData) {
    const filteredCountries = allCountriesData.filter((country) =>
      country.name.common.toLowerCase().includes(e.target.value.toLowerCase())
    );
    renderCountries(filteredCountries);
  }
});