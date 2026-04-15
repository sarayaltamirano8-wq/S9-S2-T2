function agregarTarea() {

    let texto = document.getElementById("tarea").value;

    if (texto !== "") {
        let li = document.createElement("li");
        li.textContent = texto;

        document.getElementById("lista").appendChild(li);

        document.getElementById("tarea").value = "";
    }
}