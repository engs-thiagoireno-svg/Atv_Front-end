const form = document.getElementById("formInscricao");

form.addEventListener("submit", function(event){
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;

    const ingresso = document.querySelector('input[name="ingresso"]:checked').value;
    const updates = document.getElementById("updates").checked;

    alert(
        "Inscrição realizada com sucesso!\n\n" +
        "Nome: " + nome +
        "\nEmail: " + email +
        "\nTelefone: " + telefone +
        "\nIngresso: " + ingresso +
        "\nReceber atualizações: " + (updates ? "Sim" : "Não")
    );

    form.reset();
});