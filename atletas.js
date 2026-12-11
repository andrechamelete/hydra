const atletas = [
    // { nome: "Maldo", idade: 35, posicao: "Hooker", noRugbyDesde: 2012, foto: "fotos/atletas/chamelete.jpeg" },
    // { nome: "Fran", idade: 23, posicao: "Scrum-half", noRugbyDesde: 2012, foto: "fotos/atletas/foto.jpeg" },
    // { nome: "Grazi", idade: 34, posicao: "Ponta", noRugbyDesde: 2012, foto: "fotos/atletas/foto.jpeg" },
    // { nome: "Mari", idade: 35, posicao: "Centro", noRugbyDesde: 2012, foto: "fotos/atletas/foto.jpeg" },
    // { nome: "Karine", idade: 31, posicao: "Centro", noRugbyDesde: 2012, foto: "fotos/atletas/foto.jpeg" },
    // { nome: "Paty", idade: 42, posicao: "Ponta", noRugbyDesde: 2012, foto: "fotos/atletas/foto.jpeg" },
    // { nome: "Verônica", idade: 30, posicao: "Pilar", noRugbyDesde: 2012, foto: "fotos/atletas/foto.jpeg" },
    // { nome: "Barbara", idade: 28, posicao: "Centro", noRugbyDesde: 2012, foto: "fotos/atletas/foto.jpeg" },
    // { nome: "Sara", idade: 22, posicao: "Ponta", noRugbyDesde: 2012, foto: "fotos/atletas/foto.jpeg" },
    // { nome: "Nancy", idade: 29, posicao: "Centro", noRugbyDesde: 2012, foto: "fotos/atletas/foto.jpeg" },
];

const athletesGrid = document.getElementById("athletes-grid");
const athletesEmpty = document.getElementById("athletes-empty");
const athleteCardTemplate = document.getElementById("athlete-card-template");

athletesEmpty.hidden = atletas.length > 0;

atletas.forEach(({ nome, idade, posicao, noRugbyDesde, foto }) => {
    const card = athleteCardTemplate.content.cloneNode(true);
    const image = card.querySelector("[data-athlete-photo]");

    image.src = foto;
    image.alt = `Foto de ${nome}`;
    card.querySelector("[data-athlete-name]").textContent = nome;
    card.querySelector("[data-athlete-age]").textContent = `${idade} anos`;
    card.querySelector("[data-athlete-position]").textContent = posicao;
    card.querySelector("[data-athlete-since]").textContent = noRugbyDesde;

    athletesGrid.append(card);
});
