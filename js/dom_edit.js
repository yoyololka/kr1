function find_edit() {
    document.getElementById("abc").innerHTML = "Glazyrin";
    document.getElementById("name").innerHTML = "Gleb";
}

const node_for_click = document.getElementById("for_click");
node_for_click.addEventListener("click", find_edit);
