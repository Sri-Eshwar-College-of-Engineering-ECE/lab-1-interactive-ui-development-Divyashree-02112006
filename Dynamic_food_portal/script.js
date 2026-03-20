const homeBtn = document.getElementById("homeBtn");
const foodBtn = document.getElementById("foodBtn");
const aboutBtn = document.getElementById("aboutBtn");

const homeSection = document.getElementById("homeSection");
const aboutSection = document.getElementById("aboutSection");
const container = document.getElementById("container");


homeBtn.onclick = function(){
homeSection.style.display="flex";
container.style.display="none";
aboutSection.style.display="none";
}


aboutBtn.onclick = function(){
homeSection.style.display="none";
container.style.display="none";
aboutSection.style.display="block";
}


foodBtn.onclick = function(){

homeSection.style.display="none";
aboutSection.style.display="none";
container.style.display="grid";

container.innerHTML="Loading food...";

fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")

.then(response => response.json())

.then(data => {

container.innerHTML="";


const shuffled = data.meals.sort(() => 0.5 - Math.random());


const meals = shuffled.slice(0,15);

meals.forEach(meal => {

const card = document.createElement("div");
card.className="card";

card.innerHTML=`
<img src="${meal.strMealThumb}" alt="${meal.strMeal}">
<h3>${meal.strMeal}</h3>
<p><b>Category:</b> ${meal.strCategory}</p>
<p><b>Area:</b> ${meal.strArea}</p>
`;

container.appendChild(card);

});

})

.catch(error => {
container.innerHTML="Failed to load food";
console.log(error);
});

}