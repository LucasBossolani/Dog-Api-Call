let apiUrl = 'https://dog.ceo/api/breeds/image/random';
let apiCall = async () => {
    let response = await fetch(apiUrl);
    let data = await response.json();
    console.log(data.message)
    document.getElementById('dog').setAttribute('src', data.message );
}

document.getElementById('btn').addEventListener('click', (e) => {
    e.preventDefault();
    apiCall();
})