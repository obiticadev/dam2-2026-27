// Pruebas de la generación de los tres entregables: node --test "generador/tests/*.test.js"
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const G = require('../generar.js');

const ejemplo = n => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'ejemplos', n + '.json'), 'utf8'));
const EJEMPLOS = ['autores-libros', 'profesores-correos', 'empresa', 'apuntes'];
const archivos = spec => { const r = G.generar(spec); assert.deepEqual(r.errores, []); return Object.fromEntries(r.archivos.map(a => [a.ruta, a.contenido])); };
const incluye = (txt, trozo) => assert.ok(txt.includes(trozo), `falta:\n${trozo}\n--- en ---\n${txt}`);
const noIncluye = (txt, trozo) => assert.ok(!txt.includes(trozo), `sobra «${trozo}»`);

/** Métodos de Main: nombre → cuerpo. */
function metodos(main) {
  const res = {}, re = /^    (?:private|public) static [\w<>\[\], ]+? (\w+)\(([^)]*)\) \{$/gm;
  const lineas = main.split('\n');
  for (let i = 0; i < lineas.length; i++) {
    re.lastIndex = 0; const m = re.exec(lineas[i]);
    if (!m) continue;
    let j = i + 1; while (lineas[j] !== '    }') j++;
    res[m[1]] = lineas.slice(i + 1, j).join('\n');
  }
  return res;
}

test('tres tipos de entregable con sus rutas del proyecto', () => {
  const a = archivos(ejemplo('autores-libros'));
  assert.deepEqual(Object.keys(a), ['src/main/java/modelo/Autor.java', 'src/main/java/modelo/Libro.java',
    'src/main/resources/hibernate.cfg.xml', 'src/main/java/programas/Main.java']);
});

test('con errores no se genera nada', () => {
  const s = ejemplo('autores-libros'); s.entidades[0].clase = '1x';
  const r = G.generar(s);
  assert.ok(r.errores.length > 0);
  assert.deepEqual(r.archivos, []);
});

test('hibernate.cfg.xml', () => {
  const x = archivos(ejemplo('empresa'))['src/main/resources/hibernate.cfg.xml'];
  incluye(x, '<property name="hibernate.connection.url">jdbc:sqlite:datos/empresa.db?foreign_keys=on</property>');
  incluye(x, '<property name="hibernate.dialect">org.hibernate.community.dialect.SQLiteDialect</property>');
  incluye(x, '<property name="hibernate.connection.driver_class">org.sqlite.JDBC</property>');
  incluye(x, '<property name="hibernate.show_sql">true</property>');
  incluye(x, '<property name="hibernate.hbm2ddl.auto">update</property>');
  incluye(x, '<mapping class="modelo.Departamento"/>\n        <mapping class="modelo.Empleado"/>\n        <mapping class="modelo.Proyecto"/>\n        <mapping class="modelo.Despacho"/>');
  assert.ok(x.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE hibernate-configuration'));
  const s = ejemplo('empresa'); s.base.esquema = 'validate';
  incluye(archivos(s)['src/main/resources/hibernate.cfg.xml'], '<property name="hibernate.hbm2ddl.auto">validate</property>');
});

test('entidad lado uno (Autor), como la del proyecto', () => {
  const j = archivos(ejemplo('autores-libros'))['src/main/java/modelo/Autor.java'];
  incluye(j, 'package modelo;\n\nimport jakarta.persistence.CascadeType;\nimport jakarta.persistence.Column;\nimport jakarta.persistence.Entity;\nimport jakarta.persistence.Id;\nimport jakarta.persistence.OneToMany;\nimport jakarta.persistence.Table;\n\nimport java.time.LocalDate;\nimport java.util.ArrayList;\nimport java.util.List;\n\n@Entity\n@Table(name = "Autor")\npublic class Autor {\n');
  incluye(j, '    @Id\n    @Column(name = "IdAutor")\n    private int id;\n');
  incluye(j, '    @Column(name = "nombre", nullable = false, length = 50)\n    private String nombre;\n');
  incluye(j, '    @Column(name = "pais", length = 50)\n    private String pais;\n');
  incluye(j, '    @Column(name = "fechaNacimiento")\n    private LocalDate fechaNacimiento;\n');
  incluye(j, '    @OneToMany(mappedBy = "autor", cascade = CascadeType.ALL)\n    private List<Libro> libros = new ArrayList<>();\n');
  incluye(j, '    public Autor() {\n    }\n');
  incluye(j, '    public Autor(int id, String nombre, String pais, LocalDate fechaNacimiento) {\n        this.id = id;\n        this.nombre = nombre;\n        this.pais = pais;\n        this.fechaNacimiento = fechaNacimiento;\n    }\n');
  incluye(j, '    public void agregarLibro(Libro libro) {\n        libros.add(libro);\n        libro.setAutor(this);\n    }\n');
  incluye(j, '    public void quitarLibro(Libro libro) {\n        libros.remove(libro);\n        libro.setAutor(null);\n    }\n');
  incluye(j, '    public List<Libro> getLibros() {\n        return libros;\n    }\n');
  incluye(j, '    public void setLibros(List<Libro> libros) {\n        this.libros = libros;\n    }\n');
  incluye(j, '    @Override\n    public String toString() {\n        return "Autor [id=" + id + ", nombre=" + nombre + ", pais=" + pais + ", fechaNacimiento=" + fechaNacimiento + "]";\n    }\n}\n');
});

test('entidad lado muchos (Libro): autonumérico, único, boolean y FK', () => {
  const j = archivos(ejemplo('autores-libros'))['src/main/java/modelo/Libro.java'];
  incluye(j, '    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    @Column(name = "IdLibro")\n    private Integer id;\n');
  incluye(j, '    @Column(name = "titulo", nullable = false, length = 100, unique = true)\n    private String titulo;\n');
  incluye(j, '    @Column(name = "paginas", nullable = false)\n    private int paginas;\n');
  incluye(j, '    @ManyToOne\n    @JoinColumn(name = "IdAutor", nullable = false)\n    private Autor autor;\n');
  incluye(j, '    public Libro(String titulo, int paginas, double precio, LocalDate fechaPublicacion, boolean disponible) {\n');
  incluye(j, '    public boolean isDisponible() {\n        return disponible;\n    }\n');
  incluye(j, '+ ", idAutor=" + (autor == null ? null : autor.getId()) + "]";');
  noIncluye(j, 'CascadeType');
});

test('tipos envoltorio si el campo admite null; id de texto; LocalDateTime', () => {
  const a = archivos(ejemplo('empresa'));
  const emp = a['src/main/java/modelo/Empleado.java'], pro = a['src/main/java/modelo/Proyecto.java'], dep = a['src/main/java/modelo/Departamento.java'];
  incluye(emp, '    private Long telefono;\n');
  incluye(emp, '    private double salario;\n');
  incluye(dep, '    private Double presupuesto;\n');
  incluye(pro, '    @Id\n    @Column(name = "Codigo", length = 10)\n    private String codigo;\n');
  incluye(pro, '    private LocalDateTime inicio;\n');
  incluye(pro, 'import java.time.LocalDateTime;');
  incluye(emp, '    public Long getTelefono() {');
});

test('relaciones: 1:N ordenada por campo, N:M bidireccional y 1:1 por FK', () => {
  const a = archivos(ejemplo('empresa'));
  const dep = a['src/main/java/modelo/Departamento.java'], emp = a['src/main/java/modelo/Empleado.java'];
  const pro = a['src/main/java/modelo/Proyecto.java'], des = a['src/main/java/modelo/Despacho.java'];
  incluye(dep, '    @OneToMany(mappedBy = "departamento")\n    @OrderBy("nombre ASC")\n    private List<Empleado> empleados = new ArrayList<>();\n');
  incluye(emp, '    @ManyToMany\n    @JoinTable(name = "EmpleadoProyecto",\n            joinColumns = @JoinColumn(name = "IdEmpleado"),\n            inverseJoinColumns = @JoinColumn(name = "IdProyecto"))\n    private Set<Proyecto> proyectos = new HashSet<>();\n');
  incluye(pro, '    @ManyToMany(mappedBy = "proyectos")\n    private Set<Empleado> empleados = new HashSet<>();\n');
  incluye(emp, '    public void agregarProyecto(Proyecto proyecto) {\n        proyectos.add(proyecto);\n        proyecto.getEmpleados().add(this);\n    }\n');
  incluye(emp, '    @OneToOne\n    @JoinColumn(name = "IdDespacho", unique = true)\n    private Despacho despacho;\n');
  noIncluye(des, 'OneToOne');
  incluye(emp, '+ ", idDepartamento=" + (departamento == null ? null : departamento.getId())');
  incluye(emp, '", idDespacho=" + (despacho == null ? null : despacho.getId())');
  noIncluye(emp, 'proyectos=');
});

test('relaciones de los apuntes: 1:1 clave compartida, 1:N con @OrderColumn, N:M unidireccional', () => {
  const a = archivos(ejemplo('apuntes'));
  const pro = a['src/main/java/modelo/Profesor.java'], dir = a['src/main/java/modelo/Direccion.java'], mod = a['src/main/java/modelo/Modulo.java'];
  incluye(pro, '    @OneToOne(cascade = CascadeType.ALL)\n    @PrimaryKeyJoinColumn\n    private Direccion direccion;\n');
  incluye(dir, '    @OneToOne(mappedBy = "direccion")\n    private Profesor profesor;\n');
  incluye(pro, '    @OneToMany(mappedBy = "profesor", cascade = CascadeType.ALL)\n    @OrderColumn(name = "idx")\n    private List<CorreoElectronico> correosElectronicos = new ArrayList<>();\n');
  incluye(pro, '    @ManyToMany\n    @JoinTable(name = "ProfesorModulo",');
  noIncluye(mod, 'ManyToMany');
  incluye(pro, '    public void agregarModulo(Modulo modulo) {\n        modulos.add(modulo);\n    }\n');
  incluye(pro, '    public void asignarDireccion(Direccion direccion) {\n        this.direccion = direccion;\n        if (direccion != null) {\n            direccion.setProfesor(this);\n        }\n    }\n');
});

test('variantes de navegación: 1:N solo lado uno y solo lado muchos, cascada N:M', () => {
  const s = ejemplo('autores-libros');
  s.relaciones[0].navegacion = 'uno'; s.entidades[1].herramientas.pop();
  let a = archivos(s);
  incluye(a['src/main/java/modelo/Autor.java'], '    @OneToMany(cascade = CascadeType.ALL)\n    @JoinColumn(name = "IdAutor", nullable = false)\n    private List<Libro> libros = new ArrayList<>();\n');
  incluye(a['src/main/java/modelo/Autor.java'], '    public void agregarLibro(Libro libro) {\n        libros.add(libro);\n    }\n');
  noIncluye(a['src/main/java/modelo/Libro.java'], 'Autor');
  const s2 = ejemplo('autores-libros'); s2.relaciones[0].navegacion = 'muchos'; s2.entidades[0].herramientas.pop();
  a = archivos(s2);
  noIncluye(a['src/main/java/modelo/Autor.java'], 'Libro');
  incluye(a['src/main/java/modelo/Libro.java'], '    @ManyToOne\n    @JoinColumn(name = "IdAutor", nullable = false)\n    private Autor autor;\n');
  const s3 = ejemplo('empresa'); s3.relaciones[1].cascada = true;
  incluye(archivos(s3)['src/main/java/modelo/Empleado.java'], '    @ManyToMany(cascade = {CascadeType.PERSIST, CascadeType.MERGE})\n');
});

test('Main: main limpio, herramientas concretas e independientes', () => {
  for (const n of EJEMPLOS) {
    const main = archivos(ejemplo(n))['src/main/java/programas/Main.java'];
    noIncluye(main, 'Class<'); noIncluye(main, '->'); noIncluye(main, '<T>');
    const ms = metodos(main), nombres = Object.keys(ms);
    assert.ok(nombres.includes('main'));
    for (const [m, cuerpo] of Object.entries(ms)) {
      if (m === 'main') continue;
      for (const otro of nombres) if (otro !== m) assert.ok(!new RegExp('\\b' + otro + '\\(').test(cuerpo), `${n}: ${m} llama a ${otro}`);
      if (/^(leer)/.test(m)) continue;
      assert.equal((cuerpo.match(/openSession\(\)/g) || []).length, 1, `${n}: ${m} debe abrir una sesión`);
      incluye(cuerpo, 'tx.rollback();');
    }
    for (const linea of main.split('\n')) if (/^    (private|public) static/.test(linea)) assert.ok(/ (main|\w+)\(/.test(linea));
    assert.ok(/^    private static [^(]+ \w+\(/m.test(main));
    // equilibrio de llaves y paréntesis (sin contar cadenas)
    const sin = main.replace(/"(?:\\.|[^"\\])*"/g, '""');
    assert.equal((sin.match(/\{/g) || []).length, (sin.match(/\}/g) || []).length, n + ': llaves');
    assert.equal((sin.match(/\(/g) || []).length, (sin.match(/\)/g) || []).length, n + ': paréntesis');
  }
});

test('Main de autores-libros: las herramientas del proyecto', () => {
  const main = archivos(ejemplo('autores-libros'))['src/main/java/programas/Main.java'];
  const ms = metodos(main);
  assert.deepEqual(Object.keys(ms), ['main', 'cargarDatosIniciales', 'insertarAutor', 'buscarAutor', 'eliminarAutor', 'buscarAutorConLibros',
    'buscarLibro', 'listarLibros', 'modificarPrecioLibro', 'actualizarLibro', 'contarLibros', 'buscarLibrosPrecioMenorQue',
    'mediaPrecioLibros', 'cambiarDisponibleLibrosPorAutor', 'leerTexto', 'leerEntero']);
  incluye(main, 'package programas;\n\nimport org.hibernate.Session;\nimport org.hibernate.Transaction;\n\nimport modelo.Autor;\nimport modelo.Libro;\nimport utils.HibernateUtils;\n\nimport java.time.LocalDate;\nimport java.util.List;\nimport java.util.Scanner;\n');
  incluye(main, '    private static final Scanner TECLADO = new Scanner(System.in);');
  incluye(ms.main, '        try {\n            cargarDatosIniciales();\n            // Escribe aquí el ejercicio llamando a las herramientas de abajo.\n        } finally {\n            HibernateUtils.getSessionFactory().close();\n        }');
  incluye(main, '    private static Autor buscarAutor(int id) {');
  incluye(ms.buscarAutor, '                Autor autor = sesion.find(Autor.class, id);\n                tx.commit();\n                return autor;');
  incluye(main, '    private static List<Libro> listarLibros() {');
  incluye(ms.listarLibros, 'sesion.createQuery("from Libro l order by l.id", Libro.class)');
  incluye(main, '    private static boolean modificarPrecioLibro(int id, double precio) {');
  incluye(ms.modificarPrecioLibro, '                libro.setPrecio(precio);');
  incluye(ms.actualizarLibro, '                Libro gestionado = sesion.merge(libro);');
  incluye(ms.contarLibros, 'long total = sesion.createQuery("select count(l) from Libro l", Long.class)');
  incluye(main, '    private static List<Libro> buscarLibrosPrecioMenorQue(double precio) {');
  incluye(ms.buscarLibrosPrecioMenorQue, '"from Libro l where l.precio < :precio order by l.precio", Libro.class)');
  incluye(ms.buscarLibrosPrecioMenorQue, '.setParameter("precio", precio)');
  incluye(ms.buscarAutorConLibros, '"select a from Autor a left join fetch a.libros where a.id = :id", Autor.class)');
  incluye(main, '    private static Double mediaPrecioLibros() {');
  incluye(ms.mediaPrecioLibros, 'sesion.createQuery("select avg(l.precio) from Libro l", Double.class)');
  incluye(main, '    private static int cambiarDisponibleLibrosPorAutor(boolean nuevoDisponible, int idAutor) {');
  incluye(ms.cambiarDisponibleLibrosPorAutor, 'sesion.createMutationQuery(\n                                "update Libro l set l.disponible = :nuevoDisponible where l.autor.id = :idAutor")');
  incluye(ms.eliminarAutor, '                sesion.remove(autor);');
  incluye(main, '    private static String leerTexto(String mensaje) {');
});

test('los valores long exactos llegan a Java y un número JSON impreciso se rechaza', () => {
  const s = ejemplo('empresa');
  const empleado = s.entidades.find(e => e.clase === 'Empleado');
  for (const telefono of ['9007199254740993', '-9223372036854775808', '9223372036854775807']) {
    empleado.datos[0].telefono = telefono;
    incluye(archivos(s)['src/main/java/programas/Main.java'], telefono + 'L');
  }
  empleado.datos[0].telefono = 9007199254740992;
  assert.match(G.generar(s).errores.find(e => e.ruta.endsWith('.telefono'))?.mensaje || '', /texto/);
});

test('cargarDatosIniciales: solo si la tabla está vacía, padres antes que hijos', () => {
  const ms = metodos(archivos(ejemplo('autores-libros'))['src/main/java/programas/Main.java']);
  const c = ms.cargarDatosIniciales;
  incluye(c, '                if (sesion.createQuery("select count(a) from Autor a", Long.class).getSingleResult() == 0) {\n' +
    '                    Autor autor1 = new Autor(1, "Gabriel García Márquez", "Colombia", LocalDate.of(1927, 3, 6));\n' +
    '                    sesion.persist(autor1);\n                }');
  incluye(c, '                    Libro libro1 = new Libro("Cien años de soledad", 471, 19.9, LocalDate.of(1967, 5, 30), true);\n' +
    '                    sesion.find(Autor.class, 1).agregarLibro(libro1);\n                    sesion.persist(libro1);');
  assert.ok(c.indexOf('from Autor') < c.indexOf('from Libro'));
  const e = metodos(archivos(ejemplo('empresa'))['src/main/java/programas/Main.java']);
  const d = e.cargarDatosIniciales;
  assert.ok(d.indexOf('from Departamento') < d.indexOf('from Empleado'));
  assert.ok(d.indexOf('from Proyecto') < d.indexOf('from Empleado'));
  assert.ok(d.indexOf('from Despacho') < d.indexOf('from Empleado'));
  incluye(d, 'Departamento departamento2 = new Departamento("Sistemas", null);');
  incluye(d, 'Empleado empleado1 = new Empleado(10, "Lucía \\"Lu\\" Gómez", 2100.0, LocalDate.of(2020, 2, 1), true, 600111222L);');
  incluye(d, 'Empleado empleado2 = new Empleado(11, "Óscar Núñez", 1850.75, LocalDate.of(2022, 9, 15), true, null);');
  incluye(d, '$filasDepartamento[0].agregarEmpleado(empleado1);');
  incluye(d, 'empleado1.setDespacho(sesion.find(Despacho.class, 1));');
  incluye(d, 'empleado1.agregarProyecto(sesion.find(Proyecto.class, "P-01"));');
  incluye(d, 'Proyecto proyecto1 = new Proyecto("P-01", "Portal de clientes", LocalDateTime.of(2024, 1, 8, 9, 30));');
  noIncluye(d, 'empleado2.setDespacho');
  const a = metodos(archivos(ejemplo('apuntes'))['src/main/java/programas/Main.java']).cargarDatosIniciales;
  incluye(a, 'profesor1.agregarModulo(sesion.find(Modulo.class, 1));');
  incluye(a, 'sesion.find(Profesor.class, 2).agregarCorreoElectronico(correoElectronico1);');
  // Sin datos no hay herramienta ni llamada
  const s = ejemplo('autores-libros'); s.entidades.forEach(x => { x.datos = []; });
  const m = archivos(s)['src/main/java/programas/Main.java'];
  noIncluye(m, 'cargarDatosIniciales');
  noIncluye(m, 'import java.time.LocalDate;');
});

test('escape de cadenas Java', () => {
  assert.equal(G.cadenaJava('dijo "hola"'), '"dijo \\"hola\\""');
  assert.equal(G.cadenaJava('C:\\datos'), '"C:\\\\datos"');
  assert.equal(G.cadenaJava('a\nb\tc\r'), '"a\\nb\\tc\\r"');
  assert.equal(G.cadenaJava('Ñandú más'), '"Ñandú más"');
  assert.equal(G.cadenaJava('fin \u2028 línea'), '"fin \\u2028 línea"');
});

test('eliminar el lado inverso desengancha primero', () => {
  const e = metodos(archivos(ejemplo('empresa'))['src/main/java/programas/Main.java']);
  incluye(e.eliminarProyecto, '"select e from Empleado e join e.proyectos p where p.codigo = :codigo", Empleado.class)');
  incluye(e.eliminarProyecto, '                for (Empleado empleado : empleados) {\n                    empleado.getProyectos().remove(proyecto);\n                }');
  incluye(e.eliminarDespacho, '"update Empleado e set e.despacho = null where e.despacho.id = :id")');
  incluye(e.eliminarEmpleado, '                if (empleado.getDepartamento() != null) {\n                    empleado.getDepartamento().getEmpleados().remove(empleado);\n                }');
  const a = metodos(archivos(ejemplo('apuntes'))['src/main/java/programas/Main.java']);
  incluye(a.eliminarModulo, 'select p from Profesor p join p.modulos m where m.idModulo = :idModulo');
});

test('herramientas de empresa: like, mayor que descendente, agregados y update por relación', () => {
  const main = archivos(ejemplo('empresa'))['src/main/java/programas/Main.java'];
  const e = metodos(main);
  incluye(main, '    private static List<Empleado> buscarEmpleadosNombreContiene(String nombre) {');
  incluye(e.buscarEmpleadosNombreContiene, '"from Empleado e where e.nombre like :nombre order by e.nombre", Empleado.class)');
  incluye(e.buscarEmpleadosNombreContiene, '.setParameter("nombre", "%" + nombre + "%")');
  incluye(e.buscarEmpleadosSalarioMayorQue, 'order by e.salario desc"');
  incluye(main, '    private static Double maximoSalarioEmpleados() {');
  incluye(main, '    private static Double sumaSalarioEmpleados() {');
  incluye(main, '    private static int cambiarSalarioEmpleadosPorDepartamento(double nuevoSalario, int idDepartamento) {');
  incluye(main, '    private static Proyecto buscarProyecto(String codigo) {');
  incluye(main, '    private static double leerDecimal(String mensaje) {');
  incluye(main, 'import java.time.LocalDateTime;');
  incluye(main, 'import modelo.Departamento;\nimport modelo.Despacho;\nimport modelo.Empleado;\nimport modelo.Proyecto;\n');
});
