const url = `https://jsonplaceholder.typicode.com/comments`;
let box = document.querySelector(".grid");
console.dir(box);

async function getText() {
  try {
    let res = await fetch(url);
    let data = await res.json();
    data.forEach((element) => {
      let div = document.createElement("div");
      div.innerHTML = `
            <h3>${element.title}</h3>
            <p>${element.id}</p>
            <p>${element.name}</p>
            <p>${element.email}</p>
            <p>${element.body}</p>
            `;
      box.append(div);
    });
  } catch (error) {}
}
getText();

