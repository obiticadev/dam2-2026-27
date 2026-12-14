cargarDatosIniciales();
for (Cliente cliente : listarClientes()) {
    System.out.println(cliente);
}
Cliente ana = buscarClienteConPedidos(1);
System.out.println(ana.getNombre() + ": " + ana.getPedidos().size() + " pedidos");
System.out.println(buscarTarjeta(1));
System.out.println(buscarPedido(100));
System.out.println(buscarPedido(102));
System.out.println("Primera fecha: " + minimoFechaPedidos() + " | Máximo importe: " + maximoImportePedidos());
System.out.println("VIP: " + buscarClientesPorVip(true).size());
for (Linea linea : listarLineas()) {
    System.out.println(linea);
}
System.out.println("Cambiadas: " + cambiarCantidadLineasPorPedido(5, 100));
System.out.println("Cambiados: " + cambiarImportePedidosPorFecha(99.0, LocalDate.of(2024, 3, 5)));
for (Etiqueta etiqueta : buscarPedidoConEtiquetas(101).getEtiquetas()) {
    System.out.println(etiqueta.getNombre());
}
System.out.println("Eliminar etiqueta REG: " + eliminarEtiqueta("REG"));
System.out.println("Etiquetas de 101: " + buscarPedidoConEtiquetas(101).getEtiquetas().size());
System.out.println("Eliminar tarjeta 1: " + eliminarTarjeta(1));
System.out.println(buscarCliente(1));
System.out.println("Eliminar factura 100: " + eliminarFactura(100));
System.out.println(buscarPedido(100));
Cliente cris = new Cliente("Cris", false, null);
cris.asignarTarjeta(new Tarjeta(2, "3333-4444"));
cris.agregarPedido(new Pedido(103, LocalDate.of(2024, 4, 1), 10.0));
insertarCliente(cris);
System.out.println(cris.getId() + " " + buscarClienteConPedidos(cris.getId()).getPedidos().size());
System.out.println("Eliminar cliente 3: " + eliminarCliente(cris.getId()));
System.out.println("Tarjetas: " + contarTarjetas());
System.out.println("Líneas: " + contarLineas());
System.out.println("Eliminar línea 3: " + eliminarLinea(3));
System.out.println("Líneas: " + contarLineas());
