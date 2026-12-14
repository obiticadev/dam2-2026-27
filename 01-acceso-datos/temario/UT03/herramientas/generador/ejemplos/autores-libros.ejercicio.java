cargarDatosIniciales();
System.out.println("== Libros ==");
for (Libro libro : listarLibros()) {
    System.out.println(libro);
}
System.out.println(buscarAutor(1));
modificarPrecioLibro(1, 15.5);
System.out.println(buscarLibro(1));
Libro separado = buscarLibro(2);
separado.setPaginas(370);
actualizarLibro(separado);
System.out.println(buscarLibro(2));
for (Libro libro : buscarLibrosPrecioMenorQue(18)) {
    System.out.println(libro.getTitulo() + " | " + libro.getPrecio());
}
Autor conLibros = buscarAutorConLibros(1);
System.out.println(conLibros.getNombre() + " tiene " + conLibros.getLibros().size() + " libros");
System.out.println("Precio medio: " + mediaPrecioLibros());
System.out.println("Marcados: " + cambiarDisponibleLibrosPorAutor(false, 1));
Autor nuevo = new Autor(2, "Ana Pérez", "España", LocalDate.of(1990, 5, 20));
nuevo.agregarLibro(new Libro("Mi libro", 200, 12.5, null, true));
insertarAutor(nuevo);
System.out.println("Libros: " + contarLibros());
System.out.println("Eliminado: " + eliminarAutor(2));
System.out.println("Libros: " + contarLibros() + " | Autor 2: " + buscarAutor(2));
int numero = leerEntero("Número: ");
System.out.println("Leído " + numero + " y «" + leerTexto("Texto: ") + "»");
