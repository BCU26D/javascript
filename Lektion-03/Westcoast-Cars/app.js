const saveButton = document.querySelector('button');

const vehicles = [];
vehicles.push({manufacturer:'Fiat', model:'Uno',modelYear: 2002}) // 0
vehicles.push({manufacturer:'Volvo', model:'XC60',modelYear: 2017}) // 1
vehicles.push({manufacturer:'Kia', model:'Ceed',modelYear: 2018}) // 2
vehicles.push({manufacturer:'Kia', model:'EV6',modelYear: 2022}) // 3
vehicles.push({manufacturer:'Ford', model:'Fiesta',modelYear: 2014}) // 4

const vehicleList = document.querySelector('#vehicle-list');

// Skapa en html tag(element)
const list = document.createElement('ul');

for(let vehicle of vehicles){
    // För varje bil ska vi skapa ett li element...
    const li = document.createElement('li');
    li.innerText = vehicle.manufacturer + ' ' + vehicle.model
    // Lägg till li elementet till ul elementet...
    list.appendChild(li);
}

vehicleList.appendChild(list);

// Koppla klick händelsen till knappen
saveButton.addEventListener('click',function(){
    const make = document.querySelector('#make').value;
    const model = document.querySelector('#model').value;
    const modelYear = document.querySelector('#modelYear').value;

    // Putta in den nya bilen i vehicles listan...
    vehicles.push({manufacturer:make, model:model,modelYear: modelYear})

    const li = document.createElement('li');
    li.innerText = make + ' ' + model
    // Lägg till li elementet till ul elementet...
    list.appendChild(li);
});


