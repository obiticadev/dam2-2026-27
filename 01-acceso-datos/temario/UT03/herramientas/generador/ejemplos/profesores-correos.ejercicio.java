cargarDatosIniciales();
for (Profesor profesor : listarProfesores()) {
    System.out.println(profesor);
}
System.out.println("Correos: " + contarCorreosElectronicos());
String apellido = leerTexto("Apellido: ");
for (Profesor profesor : buscarProfesoresPorApe1(apellido)) {
    System.out.println(profesor.getNombre());
}
System.out.println("Serrano: " + buscarProfesoresPorApe1("Serrano").size());
Profesor nuevo = new Profesor(5, "Elena", "Soto", "Gil");
nuevo.agregarCorreoElectronico(new CorreoElectronico(105, "elena@centro.example"));
insertarProfesor(nuevo);
Profesor conCorreos = buscarProfesorConCorreosElectronicos(5);
System.out.println(conCorreos.getNombre() + ": " + conCorreos.getCorreosElectronicos().size() + " correo(s)");
modificarApe2Profesor(5, "Gómez");
System.out.println(buscarProfesor(5));
modificarDireccionCorreoCorreoElectronico(103, "luis.martin@centro.example");
System.out.println(buscarCorreoElectronico(103));
Profesor separado = buscarProfesor(1);
separado.setNombre("Ana María");
actualizarProfesor(separado);
System.out.println(buscarProfesor(1));
System.out.println("Eliminado: " + eliminarProfesor(5) + " | Correos: " + contarCorreosElectronicos());
for (CorreoElectronico correo : listarCorreosElectronicos()) {
    System.out.println(correo);
}
System.out.println("Eliminar correo 999: " + eliminarCorreoElectronico(999));
