    let contador = 0;
    let tareaSeleccionadaParaImagen = null;

    function agregarTexto() {
      const texto = document.getElementById("nuevaTarea").value.trim();
      if (!texto) return;

      const tarea = document.createElement("div");
      tarea.className = "tarea";
      tarea.draggable = true;
      tarea.ondragstart = arrastrar;
      tarea.id = "tarea-" + contador++;

      const contenido = document.createElement("div");
      contenido.textContent = texto;
      contenido.className = "contenido-tarea";
      tarea.appendChild(contenido);

      const btnMenu = document.createElement("button");
      btnMenu.className = "mini-menu-btn";
      btnMenu.innerHTML = "⋮";
      btnMenu.onclick = function () {
        const menu = this.nextElementSibling;
        menu.style.display = menu.style.display === "block" ? "none" : "block";
      };

      const menu = document.createElement("div");
      menu.className = "mini-menu";

      const btnEditar = document.createElement("button");
      btnEditar.textContent = "Editar";
      btnEditar.onclick = () => editarTarea(tarea);

      const btnEliminar = document.createElement("button");
      btnEliminar.textContent = "Eliminar";
      btnEliminar.onclick = () => tarea.remove();

      menu.appendChild(btnEditar);
      menu.appendChild(btnEliminar);

      tarea.appendChild(btnMenu);
      tarea.appendChild(menu);

      const botones = document.createElement("div");
      botones.className = "tarea-buttons";

      const btnEnlace = document.createElement("button");
      btnEnlace.textContent = "Agregar enlace";
      btnEnlace.onclick = () => agregarEnlace(tarea);

      const btnImagen = document.createElement("button");
      btnImagen.textContent = "Agregar imagen";
      btnImagen.onclick = () => seleccionarImagen(tarea);

      botones.appendChild(btnEnlace);
      botones.appendChild(btnImagen);

      tarea.appendChild(botones);

      document.getElementById("pendientes").appendChild(tarea);

      tarea.classList.add("animada");

      document.getElementById("nuevaTarea").value = "";
    }

    function editarTarea(tarea) {
      const contenido = tarea.querySelector(".contenido-tarea");
      const nuevoTexto = prompt("Editar tarea:", contenido.textContent);
      if (nuevoTexto !== null) {
        contenido.textContent = nuevoTexto;
      }
    }

    function agregarEnlace(tarea) {
      const url = prompt("Introduce la URL:");
      if (url) {
        const enlace = document.createElement("a");
        enlace.href = url;
        enlace.target = "_blank";
        enlace.textContent = url;
        enlace.className = "enlace";
        tarea.appendChild(enlace);
      }
    }

    function seleccionarImagen(tarea) {
      tareaSeleccionadaParaImagen = tarea;
      document.getElementById("fileInput").click();
    }

    document.getElementById("fileInput").addEventListener("change", function(event) {
      const archivo = event.target.files[0];
      if (!archivo) return;

      const lector = new FileReader();
      lector.onload = function(e) {
        if (tareaSeleccionadaParaImagen) {
          const img = document.createElement("img");
          img.src = e.target.result;
          img.alt = "Imagen tarea";
          tareaSeleccionadaParaImagen.appendChild(img);
          tareaSeleccionadaParaImagen = null;
        }
      };
      lector.readAsDataURL(archivo);

      this.value = ""; // Resetear input
    });

    // Funciones para drag and drop
    function arrastrar(event) {
      event.dataTransfer.setData("text", event.target.id);
    }

    function permitirSoltar(event) {
      event.preventDefault();
    }

    function soltar(event) {
      event.preventDefault();
      const id = event.dataTransfer.getData("text");
      const tarea = document.getElementById(id);
      if (event.currentTarget.querySelector(".zona-soltar")) {
        event.currentTarget.querySelector(".zona-soltar").appendChild(tarea);
      } else {
        event.currentTarget.appendChild(tarea);
      }
    }

    // Efecto 3D en imágenes
    document.addEventListener("mousemove", (e) => {
      const imagenes = document.querySelectorAll(".tarea img");
      imagenes.forEach(img => {
        const rect = img.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const rotateX = (-y / rect.height) * 25;
        const rotateY = (x / rect.width) * 25;

        if (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        ) {
          img.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        } else {
          img.style.transform = "rotateX(0deg) rotateY(0deg)";
        }
      });
    });

    // Modal para imagen ampliada
    const modal = document.getElementById("modalImagen");
    const imagenModal = document.getElementById("imagenModal");
    const cerrarModal = document.getElementById("cerrarModal");

    document.body.addEventListener("click", (e) => {
      if (e.target.tagName === "IMG" && e.target.closest(".tarea")) {
        imagenModal.src = e.target.src;
        modal.style.display = "flex";
      }
    });

    cerrarModal.onclick = function() {
      modal.style.display = "none";
      imagenModal.src = "";
    };

    // Toggle menu lateral
    function toggleMenu() {
      const menu = document.getElementById("menuLateral");
      menu.classList.toggle("abierto");
    }

    // document.querySelector('.menu-icon').addEventListener('click', toggleMenu);
    document.getElementById('btnAgregarTarea').addEventListener('click', agregarTexto);

    const zonas = document.querySelectorAll('.zona-soltar');
    zonas.forEach(zona => {
      zona.addEventListener('dragover', permitirSoltar);
      zona.addEventListener('drop', soltar);
    });
    
