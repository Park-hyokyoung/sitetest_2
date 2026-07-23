let allData = [];

const container = document.getElementById("cardContainer");
const search = document.getElementById("search");
const result = document.getElementById("resultCount");

fetch("조항데이터.json")
    .then(res => res.json())
    .then(data => {

        allData = data;

        render(data);

    });

function render(data){

    container.innerHTML="";

    result.textContent=`결과 ${data.length}건`;

    data.forEach(item=>{

        const card=document.createElement("div");
        card.className="card";

        card.innerHTML=`
            <h2>${item.조}</h2>
            <h3>${item.제목}</h3>
            <p>${item.본문}</p>
        `;

        container.appendChild(card);

    });

}

search.addEventListener("input",()=>{

    const keyword=search.value.trim();

    if(keyword===""){
        render(allData);
        return;
    }

    const filtered=allData.filter(item=>

        item.본문.includes(keyword)

    );

    render(filtered);

});