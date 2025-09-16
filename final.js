document.addEventListener('DOMContentLoaded',()=>{
    const toggleButton1=document.querySelector('.togglebutton');
    const content1=document.querySelector('.content');
    content1.style.display='none';
    if(toggleButton1 && content1){
        toggleButton1.addEventListener('click',()=>{
            if(content1.style.display ==='none'){
                const table=generateDynamicTable();
                const table1=generateDynamicTable11();
                const table11=generateDynamicTable111();
                content1.innerHTML='';
                content1.appendChild(table);
                content1.appendChild(table1);
                content1.appendChild(table11)
                const openformbutton=document.createElement('button');
                openformbutton.textContent='Add Item';
                openformbutton.classList.add('open-form-button');

                openformbutton.addEventListener('click', ()=>{
                     window.location.href='ac.html';
            });
            const bc=document.createElement('div');
            bc.classList.add('button-container');
            bc.appendChild(openformbutton);
            content1.appendChild(bc);
            content1.style.display='block';
            toggleButton1.textContent='-';
        }
        else{
            content1.style.display='none';
            toggleButton1.textContent='+'
        }
        });
        }else{
            console.error('Elementnot Found');
        }
        });
function generateDynamicTable(){
    const data=[
{item:  'Plain Dosa', price:20},
{ item: 'Masala Dosa', price:28},
{ item: 'Onion Dosa', price: 25},
{ item: 'Karam Masala Dosa', price:30},
{ item: 'Poori', price:32},
{ item: 'Upma', price:24},
{ item: 'Vada', price:25},
{ item: 'BreadOmlette', price:30},
{ item: 'Boiled Egg', price:15}
    
    ];
    
    const table=document.createElement('table');
    table.style.width='60%';
    table.style.marginLeft='15%';
    table.style.marginTop='20%';
    table.border='1';
  
    const thead=document.createElement('thead');
    const headerRow=document.createElement('tr');
    const headers=['Breakfast Menu', 'Price'];
    headers.forEach (headerText=>{
        const th=document.createElement('th');
        th.appendChild(document.createTextNode(headerText));
        headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody=document.createElement('tbody');
    data.forEach(item=>{
        const row=document.createElement('tr');
        Object.values(item).forEach(text=>{
            const td=document.createElement('td');
            td.appendChild(document.createTextNode(text));
            row.appendChild(td);
        });
        tbody.appendChild(row);
    });
    table.appendChild(tbody);
    return table;
}    
function generateDynamicTable11(){
    const data=[
{ item: 'Plain Rice', price:15},
{ item: 'Lemon Rice', price:20},
{ item: 'Chapathi', price:10},
{ item: 'Curd Rice', price:50},
{ item: 'Sambar Rice', price: 75},
{ item: 'Aloo Fry', price:30},
{ item: 'Thotakura Pappu', price:15},
{ item: 'Veg Biryani', price: 85},
{ item: 'Chicken Biryani', price:100}, { item: 'Mini Veg Meals', price:55},
{ item: 'Large Veg Meals', price: 75},
{ item: 'Non-Veg Meals', price: 80},
{ item: 'Sprouts Bowl', price:50},
{ item: 'Mixed Grain', price:60}

    ];
    const table=document.createElement('table');
    table.style.width='60%';
    table.style.marginLeft='15%';
    table.border='1';
    table.style.marginTop='3%';
     
    const thead=document.createElement('thead');
    const headerRow=document.createElement('tr');
    const headers=['Lunch Menu','Price'];
    headers.forEach(headerText=>{
        const th=document.createElement('th');
        th.appendChild(document.createTextNode(headerText));
        headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody=document.createElement('tbody');
    data.forEach(item=>{
        const row=document.createElement('tr');
        Object.values(item).forEach(text=>{
            const td=document.createElement('td');
            td.appendChild(document.createTextNode(text));
            row.appendChild(td);
        });
        tbody.appendChild(row);
    });
    table.appendChild(tbody);
    return table;    
}
function generateDynamicTable111(){
    const data=[
        { item: 'Samosa', price:30},
{item: 'Mirchi Bajji', price:25},
{ites: 'Corn Chat', price:45},
{ item: 'Beetroot Kabab', price:50},
{ item: 'Pani Puri', price:40},
{iten: 'Sev Puri', price: 50}
    
     ];
    const table=document.createElement('table');
    table.style.width='60%';
    table.style.marginLeft='15%';
    table.border='1';
    table.style.marginTop="3%";
    
    const thead=document.createElement('thead');
    const headerRow=document.createElement('tr');
    const headers=['Snacks Menu', 'Price'];
    headers.forEach (headerText=>{
        const th=document.createElement('th');
        th.appendChild(document.createTextNode (headerText));
        headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody=document.createElement('tbody');
    data.forEach(item=>{
        const row=document.createElement('tr');
        Object.values(item).forEach(text=>{
            const td=document.createElement('td');
            td.appendChild(document.createTextNode(text));
            row.appendChild(td);
        });
        tbody.appendChild(row);
    });
    table.appendChild(tbody);
    return table;
}