    function setTab(el) {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      el.classList.add('active');
    }





    // 1. Capturamos el select (FILTRO DE COLEGIOS.)
    let filtro = document.getElementById('filtro');

    // 2. Capturamos TODAS las cartas juntas. 
    // OJO ACÁ: Le agregué un punto ('.product-card') asumiendo que es una clase. 
    // Si tus cartas usan la etiqueta <product-card>, sacale el punto.
    let cards = document.querySelectorAll('.product-card');

    filtro.addEventListener('change', (evento) => {
      // Guardamos qué colegio eligió el usuario en el select
      const categoriaSeleccionada = evento.target.value;
      console.log('Filtro cambiado a:', categoriaSeleccionada);

      // Recorremos carta por carta
      cards.forEach(card => {
        // Si eligió "Todos" o si la carta tiene la clase del colegio seleccionado
        if (categoriaSeleccionada === 'Todos-los-colegios' || card.classList.contains(categoriaSeleccionada)) {
          // La mostramos
          card.style.display = 'inline-block';
        } else {
          // Si no coincide, la ocultamos
          card.style.display = 'none';
        }
      });
    });

    //filtro deportivo/diario
    let filtroTab = document.querySelector('.filter-tabs');
    let deportivo = document.querySelector('.section-pe');
    let diario = document.querySelector('.products-grid');

    let tabs = document.querySelectorAll('.tab-btn');

    filtroTab.addEventListener('click', (e) => {
      const opcionElegida = e.target.value;
      console.log('Filtro cambiado a:', opcionElegida);
      tabs.forEach(tab => {
        if ( opcionElegida === 'Todos-los-colegios' && tab.classList.contains('active')) {
            diario.classList.remove('oculto');
            deportivo.classList.remove('oculto');
        }
        else if (tab.classList.contains('active') || opcionElegida === 'deportivo') {
          diario.classList.add('oculto');
           deportivo.classList.remove('oculto');
        }
        else if(tab.classList.contains('active') || opcionElegida === 'diario'){
            deportivo.classList.add('oculto');
            diario.classList.remove('oculto');
        }
      }


      )
    }
    )



