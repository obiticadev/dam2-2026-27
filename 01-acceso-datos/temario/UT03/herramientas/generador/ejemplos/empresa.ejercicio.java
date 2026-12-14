cargarDatosIniciales();
for (Departamento departamento : listarDepartamentos()) {
    System.out.println(departamento);
}
Departamento desarrollo = buscarDepartamentoConEmpleados(1);
System.out.println(desarrollo.getNombre() + ": " + desarrollo.getEmpleados().size() + " empleados");
for (Empleado empleado : desarrollo.getEmpleados()) {
    System.out.println("  " + empleado.getNombre());
}
System.out.println(buscarEmpleado(10));
for (Empleado empleado : buscarEmpleadosNombreContiene("ar")) {
    System.out.println(empleado.getNombre());
}
for (Empleado empleado : buscarEmpleadosSalarioMayorQue(2000)) {
    System.out.println(empleado.getNombre() + " " + empleado.getSalario());
}
System.out.println("Suma: " + sumaSalarioEmpleados() + " | Máximo: " + maximoSalarioEmpleados());
System.out.println("Modificado: " + modificarSalarioEmpleado(11, 1900));
System.out.println("Cambiados: " + cambiarSalarioEmpleadosPorDepartamento(2400, 2));
System.out.println("Proyectos de 10: " + buscarEmpleadoConProyectos(10).getProyectos().size());
System.out.println("Empleados en P-01: " + buscarProyectoConEmpleados("P-01").getEmpleados().size());
System.out.println(buscarProyecto("P-01"));
System.out.println("Eliminar P-02: " + eliminarProyecto("P-02"));
System.out.println("Proyectos de 10: " + buscarEmpleadoConProyectos(10).getProyectos().size());
System.out.println("Eliminar despacho 2: " + eliminarDespacho(2));
System.out.println(buscarEmpleado(12));
Empleado separado = buscarEmpleado(11);
separado.setActivo(false);
actualizarEmpleado(separado);
System.out.println(buscarEmpleado(11));
System.out.println("Eliminar 12: " + eliminarEmpleado(12));
System.out.println("En Sistemas: " + buscarDepartamentoConEmpleados(2).getEmpleados().size());
System.out.println("Despachos: " + contarDespachos() + " | Departamentos: " + contarDepartamentos());
if (contarDepartamentos() == 2) {
    Departamento calidad = new Departamento("Calidad", 5000.0);
    insertarDepartamento(calidad);
    System.out.println("Nuevo id: " + calidad.getId());
}
for (Departamento departamento : listarDepartamentos()) {
    System.out.println(departamento.getId() + " " + departamento.getNombre());
}
double salario = leerDecimal("Salario: ");
System.out.println("Por encima de " + salario + ": " + buscarEmpleadosSalarioMayorQue(salario).size());
