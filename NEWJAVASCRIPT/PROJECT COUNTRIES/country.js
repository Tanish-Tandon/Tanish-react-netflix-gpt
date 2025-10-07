const countryName = new URLSearchParams(location.search).get('name');
const flagImage = document.querySelector('.country-details img');
const countryNameH1 = document.querySelector('.country-details H1');
const nativeName = document.querySelector('.native-name');
const population = document.querySelector('.population');
const region = document.querySelector('.region');
const subRegion = document.querySelector('.sub-region');
const capital = document.querySelector('.capital');
const topleveldomain = document.querySelector('.top-level-domain');
const currencies = document.querySelector('.currencies');
const languages = document.querySelector('.languages');
const boarderCountries = document.querySelector('.border-countries');
const themeChanger = document.querySelector('.theme-changer');
const themeText = document.querySelector('.theme-text');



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

window.addEventListener('pageshow',applyTheme);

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


fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
  .then((res) => res.json())
  .then(([country]) => {
    flagImage.src = country.flags.svg;
    flagImage.addEventListener('load', () => flagImage.classList.remove('shimmer-bg'));
    countryNameH1.innerText = country.name.common;
    countryNameH1.classList.remove('shimmer-bg');
    population.innerText = country.population.toLocaleString('en-IN');
    population.classList.remove('shimmer-bg');
    region.innerText = country.region;
    region.classList.remove('shimmer-bg');
    topleveldomain.innerText = country.tld.join(', ');
    topleveldomain.classList.remove('shimmer-bg');
    capital.innerText = country.capital?.[0] || 'N/A';
    capital.classList.remove('shimmer-bg');
    subRegion.innerText = country.subregion || 'N/A';
    subRegion.classList.remove('shimmer-bg');
    nativeName.innerText = country.name.nativeName ? Object.values(country.name.nativeName)[0].common : country.name.common;
    nativeName.classList.remove('shimmer-bg');
    currencies.innerText = country.currencies ? Object.values(country.currencies).map((c) => c.name).join(', ') : 'N/A';
    currencies.classList.remove('shimmer-bg');
    languages.innerText = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
    languages.classList.remove('shimmer-bg');

    if (country.borders) {
      country.borders.forEach((border) => {
        fetch(`https://restcountries.com/v3.1/alpha/${border}`)
          .then((res) => res.json())
          .then(([borderCountry]) => {
            const borderCountryTag = document.createElement('a');
            borderCountryTag.innerText = borderCountry.name.common;
            borderCountryTag.href = `country.html?name=${borderCountry.name.common}`;
            boarderCountries.append(borderCountryTag);
          });
      });
    }
  });



// const countryName = new URLSearchParams(location.search).get('name')

// const flagImage=document.querySelector('.country-details img')


// const countryNameH1=document.querySelector('.country-details H1')


// const nativeName=document.querySelector('.native-name')


// const population=document.querySelector('.population')


// const region=document.querySelector('.region')


// const subRegion=document.querySelector('.sub-region')


// const capital=document.querySelector('.capital')

// const topleveldomain=document.querySelector('.top-level-domain')



// const currencies=document.querySelector('.currencies')


// const languages=document.querySelector('.languages')



// const boarderCountries=document.querySelector('.border-countries')



// const themeChanger = document.querySelector('.theme-changer');
// const themeText = document.querySelector('.theme-text');



// const savedTheme=localStorage.getItem('theme');
// if(savedTheme==='dark'){
//     document.body.classList.add('dark');
//     themeText.innerText='Light Mode';
// }
// else{
//     document.body.classList.remove('dark');
//     themeText.innerText='Dark Mode';
// }

// themeChanger.addEventListener('click',()=>{
//     document.body.classList.toggle('dark');

//     if(document.body.classList.contains('dark')){
//         localStorage.setItem('theme','dark');
//         themeText.innerText='Dark Mode'
//     }
// });


// fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
//   .then((res) => res.json())
//   .then(([country]) => {
    
//     flagImage.src = country.flags.svg;
//     flagImage.addEventListener('load', () => {
//         flagImage.classList.remove('shimmer-bg');
//     });

//     countryNameH1.innerText = country.name.common;
//     countryNameH1.classList.remove('shimmer-bg');

//     population.innerText = country.population.toLocaleString('en-IN');
//     population.classList.remove('shimmer-bg');

//     region.innerText = country.region;
//     region.classList.remove('shimmer-bg');

//     topleveldomain.innerText = country.tld.join(', ');
//     topleveldomain.classList.remove('shimmer-bg');

//     if (country.capital) {
//         capital.innerText = country.capital?.[0];
//     }
//     capital.classList.remove('shimmer-bg');

//     if (country.subregion) {
//         subRegion.innerText = country.subregion;
//     }
//     subRegion.classList.remove('shimmer-bg');

//     if (country.name.nativeName) {
//         nativeName.innerText = (Object.values(country.name.nativeName)[0].common);
//     } else {
//         nativeName.innerText = country.name.common;
//     }
//     nativeName.classList.remove('shimmer-bg');

//     if (country.currencies) {
//         currencies.innerText = Object.values(country.currencies).map((currency) => currency.name).join(', ');
//     }
//     currencies.classList.remove('shimmer-bg');

//     if (country.languages) {
//         languages.innerText = Object.values(country.languages).join(', ');
//     }
//     languages.classList.remove('shimmer-bg');

//     if(country.borders){
//         country.borders.forEach((border)=>{
//             fetch(`https://restcountries.com/v3.1/alpha/${border}`)
//             .then((res)=>res.json())
//             .then(([borderCountry])=>{
//                 const borderCountryTag = document.createElement('a');
//                 borderCountryTag.innerText = borderCountry.name.common;
//                 borderCountryTag.href = `country.html?name=${borderCountry.name.common}`; 
//                 borderCountryTag.classList.add("border-country"); 
//                 boarderCountries.append(borderCountryTag);
//             })
//         })
//     }
//   });

// fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
//   .then((res) => res.json())
//   .then(([country]) => {
//     console.log(Object.values(country.name.nativeName)[0].common)
//     flagImage.src=country.flags.svg


//     countryNameH1.innerText=country.name.common



//     population.innerText=country.population.toLocaleString('en-IN')


//     region.innerText=country.region




//     topleveldomain.innerText=country.tld.join(', ')

  




//     if(country.capital){
//         capital.innerText=country.capital?.[0]
//     }



//     if(country.subregion){
//         subRegion.innerText=country.subregion
//     }







//     if(country.name.nativeName){
//         nativeName.innerText=(Object.values(country.name.nativeName)[0].common)


//     }
//     else{
//         nativeName.innerText=country.name.common
//     }




//     if(country.currencies){
//         currencies.innerText=Object.values(country.currencies).map((currency)=>currency.name).join(', ')
//     }



//     if(country.languages){
//         languages.innerText=Object.values(country.languages).join(', ')
//     }




    // if(country.borders){
    //     country.borders.forEach((border)=>{
            
    //         fetch(`https://restcountries.com/v3.1/alpha/${border}`)
    //         .then((res)=>res.json())
    //         .then((borderCountry)=>{
    //             // console.log(borderCountry)



    //             const borderCountryTag=document.createElement('a')

    //             borderCountryTag.innerText=borderCountry.name.common
    //             console.log(borderCountryTag)

    //             boarderCountries.append(borderCountryTag)




//                 if(country.borders){
//     country.borders.forEach((border)=>{
//         fetch(`https://restcountries.com/v3.1/alpha/${border}`)
//         .then((res)=>res.json())
//         .then(([borderCountry])=>{
//             const borderCountryTag = document.createElement('a');
//             borderCountryTag.innerText = borderCountry.name.common;
//             borderCountryTag.href = `country.html?name=${borderCountry.name.common}`; 
//             borderCountryTag.classList.add("border-country"); 
//             boarderCountries.append(borderCountryTag);
//         })
//     })
// }

// //             })
          
// //         })
// //     }




   
//   })
