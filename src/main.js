const URL = "https://v1.appbackend.io/v1/rows/d6o6RTyWw1Wc"

async function getData (URL) {
    try {
        const res = await fetch (URL)
        const data = await res.json()
        return data

    } catch (err) {
        console.log(err)
        return []
    }

}

async function main (){
    const things = await getData (URL)

    things.data.forEach ((thing)=> {
        const thingContainer = document.createElement ("div")
        const namaContainer = document.createElement ("h2")
        const priceContainer = document.createElement ("p")

        namaContainer.textContent = thing.nama
        priceContainer.textContent = Number(thing.price)
        thingContainer.append (namaContainer,priceContainer)

        document.body.append (thingContainer)
    })

}

main ()

const namaInput = document.getElementById ("nama")
const priceInput = document.getElementById ("price")
const submitButton = document.getElementById ("submit")

submitButton.addEventListener ("click", async ()=> {
    const namaValue = namaInput.value
    const priceValue = priceInput.value

    const res = await fetch (URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify([{nama: namaValue, price: priceValue}])
    })
    window.location.reload()    
})