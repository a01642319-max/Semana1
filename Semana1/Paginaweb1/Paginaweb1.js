
const PaginaPrincipal = document.getElementById("PaginaPrincipal");
const LI_container = document.getElementById("log-in-container")
const BotonIS = document.getElementById("BotonIS");
const Usuario = document.getElementById("Usuario");
const password = document.getElementById("password");
const errormsg = document.getElementById("Mensaje-de-error");
const container = document.getElementById("container");
const Botoninfo1 = document.getElementById("Botoninfo1");
const Botoninfo2 = document.getElementById("Botoninfo2");
const Botoninfo3 = document.getElementById("Botoninfo3");
const imgdisplay = document.getElementById("imgdisplay");
const formaimg = document.getElementById("formaimg");
const PaginaMorfin = document.getElementById("PaginaMorfin")
const QuienSoycontainer = document.getElementById("QuienSoycontainer");
const CarcteristicasContainer = document.getElementById("CarcteristicasContainer");
const Participaciones_container = document.getElementById("Participaciones_container");

BotonIS.addEventListener("click", function(){
    if ((Usuario.value == "Zeymer" && password.value== "Nuclea")
        ||
        (Usuario.value== "visitante" && password.value== "Nuclea")){

            LI_container.classList.add("hidden");
            PaginaPrincipal.classList.remove("hidden");
            container.classList.add("hidden");
        }

    else if (Usuario.value== "Morfin" && password.value== "Solutions"){
            LI_container.classList.add("hidden");
            PaginaMorfin.classList.remove("hidden");
            container.classList.add("hidden");
            QuienSoycontainer.classList.add("hidden");
            CarcteristicasContainer.classList.add("hidden");
            Participaciones_container.add("hidden");
    }
    else if ( !Usuario.value || !password.value) {
        errormsg.textContent = "Favor de llenar ambos espacios"
    }
    else {
        errormsg.textContent = "Usuario o contrsaeña incorrecta"
    }
});

Botoninfo1.addEventListener("click", () => {
    formaimg.src = "Imagenes_Pagina/imgBotoninfo1.jpeg";
    imgdisplay.style.display = "flex";
});

Botoninfo2.addEventListener("click", () => {
    formaimg.src = "Imagenes_Pagina/imgBotoninfo2.jpeg";
    imgdisplay.style.display = "flex";
});

Botoninfo3.addEventListener("click", () => {
    formaimg.src = "Imagenes_Pagina/imgBotoninfo3.jpeg";
    imgdisplay.style.display = "flex";
});

imgdisplay.addEventListener("click", () =>{
    imgdisplay.style.display = "none";
})










