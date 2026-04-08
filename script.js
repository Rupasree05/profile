var fullName=document.querySelector("#fullName")
var gender=document.querySelector("#gender")
var phone=document.querySelector("#phone")
var email=document.querySelector("#email")
var profile = document.querySelector("#profile")

fullName.innerHTML='loading..'
gender.innerHTML='loading..'
phone.innerHTML='loading..'
email.innerHTML='loading..'

async function fetchUser() {

    const rawRes=await fetch("https://randomuser.me/api/")
    const data=await rawRes.json()
    const user=data.results[0]

    console.log(user)

    profile.src=user.picture.large
    email.innerHTML=user.email
    phone.innerHTML=user.phone
    gender.innerHTML=user.gender
    fullName.innerHTML = `${user.name.title} ${user.name.first} ${user.name.last}`
}
fetchUser()