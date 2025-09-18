document.getElementById("rollButton").addEventListener("click", () => {
    let objects = [
        {
            "id": "d1",
            "range": [1,6]
        },
        {
            "id": "d2",
            "range": [1,6]
        },
        {
            "id": "d3",
            "range": [1,6]
        },
        {
            "id": "d4",
            "range": [4,9]
        },
        {
            "id": "d5",
            "range": [4,9]
        },
        {
            "id": "d6",
            "range": [4,9]
        },
        
    ]
    let count = 0
    const maxReps = 7
    let intervalTime = 50
    const randomInterval = setInterval(() => {
        for(let i = 0; i < objects.length; i++){
            const obj = document.getElementById(objects[i]["id"])
            obj.innerText = Math.floor(Math.random()*(objects[i]["range"][1]-objects[i]["range"][0]+1)) + objects[i]["range"][0]
        }
        count++
        if (count > maxReps){
            clearInterval(randomInterval)
        }

    }, intervalTime);
    
})