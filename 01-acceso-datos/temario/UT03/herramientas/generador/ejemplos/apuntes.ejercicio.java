cargarDatosIniciales();
Profesor juan = buscarProfesor(1);
System.out.println(juan + " | " + juan.getDireccion());
System.out.println(buscarDireccion(1));
System.out.println("Dirección de Rosa: " + buscarProfesor(2).getDireccion());
for (CorreoElectronico correo : buscarProfesorConCorreosElectronicos(2).getCorreosElectronicos()) {
    System.out.println(correo.getDireccionCorreo());
}
System.out.println("Módulos de Juan: " + buscarProfesorConModulos(1).getModulos().size());
Profesor sergio = new Profesor(3, "Sergio", "Mateo", "Ramis");
sergio.asignarDireccion(new Direccion(3, "Calle de la sarten", 23, "Manises", "Valencia"));
sergio.agregarCorreoElectronico(new CorreoElectronico(10, "sergio@yahoo.com"));
insertarProfesor(sergio);
System.out.println(buscarProfesor(3).getDireccion());
System.out.println("Direcciones: " + contarDirecciones() + " | Correos: " + contarCorreosElectronicos());
System.out.println("Eliminado: " + eliminarProfesor(3));
System.out.println("Direcciones: " + contarDirecciones() + " | Correos: " + contarCorreosElectronicos());
for (Modulo modulo : listarModulos()) {
    System.out.println(modulo);
}
System.out.println("Eliminar módulo 3: " + eliminarModulo(3));
System.out.println("Módulos de Rosa: " + buscarProfesorConModulos(2).getModulos().size());
