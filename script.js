// --- Funções para interagir com as APIs ---

// BUSCADOR DE CEP
async function fetchCepData(cep) {
  const resultDiv = document.getElementById("cep-result");
  resultDiv.innerHTML = "<p>Buscando CEP...</p>"; // Mensagem de carregamento
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();

    if (data.erro) {
      resultDiv.innerHTML = "<p>CEP não encontrado ou inválido.</p>";
    } else {
      resultDiv.innerHTML = `
                <h2>Resultado:</h2>
                <p><strong>Logradouro:</strong> ${data.logradouro}</p>
                <p><strong>Bairro:</strong> ${data.bairro}</p>
                <p><strong>Cidade:</strong> ${data.localidade}</p>
                <p><strong>Estado:</strong> ${data.uf}</p>
                <p><strong>IBGE:</strong> ${data.ibge}</p>
            `;
    }
  } catch (error) {
    console.error("Erro ao buscar CEP:", error);
    resultDiv.innerHTML = "<p>Erro ao carregar dados do CEP.</p>";
  }
}

// JSONPlaceholder
async function fetchPosts() {
  const postsContainer = document.getElementById("posts-container");
  postsContainer.innerHTML = "<p>Carregando posts...</p>"; // Mensagem de carregamento
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=2"
    );
    const posts = await response.json();

    if (posts.length === 0) {
      postsContainer.innerHTML = "<p>Nenhum post encontrado.</p>";
      return;
    }

    let postsHtml = "<h2>Últimos Posts:</h2>";
    posts.forEach((post) => {
      postsHtml += `
                <div class="post-item">
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                </div>
            `;
    });
    postsContainer.innerHTML = postsHtml;
  } catch (error) {
    console.error("Erro ao buscar posts:", error);
    postsContainer.innerHTML = "<p>Erro ao carregar os posts.</p>";
  }
}

// IMAGENS DE GATOS ALEATÓRIOS
async function fetchRandomCatImage() {
  const catImageContainer = document.getElementById("cat-image-container");
  catImageContainer.innerHTML = "<p>Carregando imagem de gato...</p>";
  try {
    const response = await fetch("https://api.thecatapi.com/v1/images/search");
    const data = await response.json();

    if (data && data.length > 0 && data[0].url) {
      catImageContainer.innerHTML = `<img src="${data[0].url}" alt="Imagem aleatória de gato" class="cat-image">`;
    } else {
      catImageContainer.innerHTML =
        "<p>Não foi possível carregar a imagem do gato.</p>";
    }
  } catch (error) {
    console.error("Erro ao buscar imagem de gato:", error);
    catImageContainer.innerHTML = "<p>Erro ao carregar a imagem do gato.</p>";
  }
}

// IMAGENS DE CACHORROS ALEATÓRIOS
async function fetchRandomDogImage() {
  const dogImageContainer = document.getElementById("dog-image-container");
  dogImageContainer.innerHTML = "<p>Carregando imagem de cachorro...</p>";
  try {
    const response = await fetch("https://api.thedogapi.com/v1/images/search");
    const data = await response.json();

    if (data && data.length > 0 && data[0].url) {
      dogImageContainer.innerHTML = `<img src="${data[0].url}" alt="Imagem aleatória de cachorro" class="cat-image">`;
    } else {
      dogImageContainer.innerHTML =
        "<p>Não foi possível carregar a imagem do cachorro.</p>";
    }
  } catch (error) {
    console.error("Erro ao buscar imagem de cachorro:", error);
    dogImageContainer.innerHTML =
      "<p>Erro ao carregar a imagem do cachorro.</p>";
  }
}

// CONSELHOS ALEATÓRIOS
async function fetchFourAdvices() {
  const adviceContainer = document.getElementById("advice-container");
  adviceContainer.innerHTML = "<p>Carregando conselhos...</p>";
  let advicesHtml = "<h2>Conselhos:</h2>";
  const numberOfAdvices = 4;
  const advicePromises = [];

  try {
    for (let i = 0; i < numberOfAdvices; i++) {
      advicePromises.push(
        fetch("https://api.adviceslip.com/advice").then((res) => res.json())
      );
    }

    const allAdvicesData = await Promise.all(advicePromises);

    allAdvicesData.forEach((data, index) => {
      if (data && data.slip && data.slip.advice) {
        advicesHtml += `<div class="advice-item"><p>"${data.slip.advice}"</p></div>`;
      } else {
        advicesHtml += `<div class="advice-item"><p>Não foi possível carregar o conselho ${
          index + 1
        }.</p></div>`;
      }
    });
    adviceContainer.innerHTML = advicesHtml;
  } catch (error) {
    console.error("Erro ao buscar conselhos:", error);
    adviceContainer.innerHTML = "<p>Erro ao carregar os conselhos.</p>";
  }
}

// AGIFY API
async function fetchAgeByName() {
  const nameInput = document.getElementById("name-input");
  const ageResultDiv = document.getElementById("age-result");
  const name = nameInput.value.trim();

  if (!name) {
    ageResultDiv.innerHTML =
      "<p>Por favor, digite um nome para adivinhar a idade.</p>";
    return;
  }

  ageResultDiv.innerHTML = `<p>Adivinhando idade para ${name}...</p>`;
  try {
    const response = await fetch(`https://api.agify.io/?name=${name}`);
    const data = await response.json();

    if (data && data.age !== null) {
      ageResultDiv.innerHTML = `<p>O nome "${data.name}" tem uma idade estimada de <strong>${data.age}</strong> anos.</p><p>Contagem: ${data.count} registros.</p>`;
    } else {
      ageResultDiv.innerHTML = `<p>Não foi possível adivinhar a idade para o nome "${name}".</p>`;
    }
  } catch (error) {
    console.error("Erro ao buscar idade:", error);
    ageResultDiv.innerHTML = "<p>Erro ao carregar a estimativa de idade.</p>";
  }
}

// IPIFY API
async function fetchPublicIP() {
  const ipResultDiv = document.getElementById("ip-result");
  ipResultDiv.innerHTML = "<p>Carregando seu endereço IP...</p>";
  try {
    const response = await fetch("https://api.ipify.org?format=json");
    const data = await response.json();

    if (data && data.ip) {
      ipResultDiv.innerHTML = `<p>Seu endereço IP público é: <strong>${data.ip}</strong></p>`;
    } else {
      ipResultDiv.innerHTML = "<p>Não foi possível obter o endereço IP.</p>";
    }
  } catch (error) {
    console.error("Erro ao buscar IP:", error);
    ipResultDiv.innerHTML = "<p>Erro ao carregar o endereço IP.</p>";
  }
}

// --- Event Listeners e Inicialização ---

document.addEventListener("DOMContentLoaded", () => {
  // Carrega os dados iniciais ao carregar a página
  fetchPosts();
  fetchRandomCatImage();
  fetchRandomDogImage();
  fetchFourAdvices();
  fetchPublicIP();

  // Event Listeners para os formulários e botões
  document
    .getElementById("cep-form")
    .addEventListener("submit", async (event) => {
      event.preventDefault();
      const cep = document.getElementById("cep-input").value;
      fetchCepData(cep);
    });

  document
    .getElementById("load-cat-button")
    .addEventListener("click", fetchRandomCatImage);
  document
    .getElementById("load-dog-button")
    .addEventListener("click", fetchRandomDogImage);
  document
    .getElementById("load-advice-button")
    .addEventListener("click", fetchFourAdvices);
  document
    .getElementById("load-ip-button")
    .addEventListener("click", fetchPublicIP);

  document
    .getElementById("age-form")
    .addEventListener("submit", async (event) => {
      event.preventDefault();
      fetchAgeByName();
    });
});
