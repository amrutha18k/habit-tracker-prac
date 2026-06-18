let charecter = [];

const create = document.querySelector('.btn-create');

let nameInp = document.querySelector('.name-inp-js');
let typeInp = document.querySelector('.type-inp-js');
let powerInp = document.querySelector('.power-inp-js');

let showPlace = document.querySelector('.container');

create.addEventListener('click', () => {

  charecter.push({
    name: nameInp.value,
    type: typeInp.value,
    power: powerInp.value
  });

  nameInp.value = '';
  typeInp.value = '';
  powerInp.value = '';

  //renderCharacters();//
});

let show=document.querySelector('.btn-show');
show.addEventListener('click',()=>{
  renderCharacters();
});

function renderCharacters() {
  let html = '';
  for (let i = 0; i < charecter.length; i++) {
    html += `
      <div class="cnt">
        <div class="charecter-div">
          <strong>Book no: ${i + 1}</strong>
          <p>
            <strong>Book Name</strong>: ${charecter[i].name}
          </p>
          <p>
            <strong>Book Genre</strong>: ${charecter[i].type}
          </p>
          <p>
            <strong>Author Name</strong>: ${charecter[i].power}
          </p>
          <button
            class="del-btn del-js"
            data-index="${i}">
            Delete
          </button>
        </div>
      </div>
    `;
  }

  showPlace.innerHTML = html;
  const delBtns = document.querySelectorAll('.del-js');
  delBtns.forEach((button) => {
    button.addEventListener('click', () => {
      const index = button.dataset.index;
      charecter.splice(index, 1);
      renderCharacters();
    });
  });
}