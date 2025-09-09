 const getuser = document.querySelector("#getuser");

function getNewUser(){
    fetch(`https://randomuser.me/api/`)
.then(raw => raw.json())
.then(result => {
    const { name, email, gender, picture } = result.results[0];

    document.querySelector("#parent").innerHTML += `
        <div class="card w-50 p-3.5 rounded-xl bg-zinc-800">
            <div class="w-16 h-16 bg-zinc-500 rounded-xl mb-2 overflow-hidden"> 
                <img src="${picture.large}" class="w-full h-full object-cover" alt="User Image">
            </div>
            <h3 class="font-semibold text-lg">${name.first}</h3>
            <h5 class="text-xs font-semibold opacity-60">${gender}</h5>
            <h6 class="text-xs opacity-40">${email}</h6>
            <p class="mt-2 text-sm font-semibold opacity-80">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor pariatur ratione commodi!</p>
        </div>
    `;
});
}

getuser.addEventListener("click", getNewUser);
