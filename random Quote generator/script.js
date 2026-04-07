const quotes=[
    "You have to believe in yourself when no one else does.",
     "When you have a dream, you’ve got to grab it and never let go",
     "Spread love everywhere you go. Let no one ever come without leaving happier.” —Mother Teresa",
     "Be yourself; everyone else is already taken.",
     "The biggest adventure you can take is to live the life of your dreams.",
     "The only thing we have to fear is fear itself.",
     "Some people want it to happen, some wish it would happen, others make it happen.",
     "It does not matter how slowly you go, as long as you do not stop.",
     "Find out who you are and do it on purpose",
     "For me, becoming isn’t about arriving somewhere or achieving a certain aim. I see it instead as forward motion, a means of evolving, a way to reach continuously toward a better self. The journey doesn’t end.",
     "You can be everything. You can be the infinite amount of things that people are"

];
const  button=document.querySelector('button');
const quote=document.querySelector("h1");
button.addEventListener('click',()=>
{
    const index=Math.floor(Math.random()*11);
    quote.textContent=quotes[index];
    

})