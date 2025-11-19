let happy= document.getElementById("happy")
let sad= document.getElementById("sad")
let angry = document.getElementById("angry")
let show = document.getElementById("show")

let supaapi = "https://pbqrvvclzeivppnvfeoy.supabase.co"
let key="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBicXJ2dmNsemVpdnBwbnZmZW95Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0ODMwNTMsImV4cCI6MjA3OTA1OTA1M30.2-R-fRh2CO1_tbKT7TIKNeEeVIotUCZVHTlX_cTsKOQ"
const client = supabase.createClient(supaapi, key)

console.log(client);
happyCount=0
sadCount=0
angryCount=0

//happy//
happy.addEventListener("click" , async ()=>{
   happyCount++
    let api = await fetch("https://dummyjson.com/c/2cad-0e59-4650-a495")
let realdata = await api.json()
let Data = Math.floor(Math.random()*realdata.length)
let data = realdata[Data]

show.innerHTML=`
<h2>&nbsp &nbsp &nbsp &nbsp &nbsp Title:  <br> 🎶${data.title}🎶</h2>
<h3>Artist: 🧑‍🎤${data.artist}🎤🧑</h3>
<a href="${data.url}">🔗<b>Url:</b> ${data.url}🔗</a>
`
const { error } = await client
  .from('songs')
  .insert({ 
    happy:happyCount,
   })
   if (error){
    console.log(error.message);
   } 
})

//sad//
sad.addEventListener("click" , async ()=>{
       sadCount++
    let api = await fetch("https://dummyjson.com/c/000f-995d-4a41-9d67")
let realdata= await api.json()
let Data = Math.floor(Math.random()*realdata.length)
let data = realdata[Data] 
show.innerHTML=`
<h2>&nbsp &nbsp &nbsp &nbsp &nbsp Title:  <br> 🎶${data.title}🎶</h2>
<h3>Artist: 🧑‍🎤${data.artist}🎤🧑</h3>
<a href="${data.url}">🔗<b>Url:</b> ${data.url}🔗</a>
`
const { error } = await client
  .from('songs')
  .insert({ 
    sad:sadCount,
   })
   if (error){
    console.log(error.message);
   } 
})

//angry//
angry.addEventListener("click" ,  async()=>{
       angryCount++
    let api = await fetch("https://dummyjson.com/c/99d4-fc28-46e5-8971")
let realdata= await api.json()
let Data = Math.floor(Math.random()*realdata.length)
let data = realdata[Data] 
show.innerHTML=`
<h2>&nbsp &nbsp &nbsp &nbsp &nbsp Title:  <br> 🎶${data.title}🎶</h2>
<h3>Artist: 🧑‍🎤${data.artist}🎤🧑</h3>
<a href="${data.url}">🔗<b>Url:</b> ${data.url}🔗</a>
`
const { error } = await client
  .from('songs')
  .insert({ 
    angry:angryCount,
   })
   if (error){
    console.log(error.message);
   } 
})