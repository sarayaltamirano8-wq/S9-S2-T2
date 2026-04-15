function agregarTarea() {
    let texto = document.getElementById("tarea").value;

    if (texto !== "") {
        let li = document.createElement("li");
        li.textContent = texto;

        // eliminar al hacer click
        li.onclick = function() {
            this.remove();
        };

        document.getElementById("lista").appendChild(li);
        document.getElementById("tarea").value = "";
    }
}