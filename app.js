// Clase que consume datos desde el servicio web
class UsersService {
  constructor() {
    this.users = [];
  }

  async init() {
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      this.users = await res.json();
      console.log("✅ Datos cargados correctamente");
    } catch (error) {
      console.error("❌ Error al cargar datos:", error);
    }
  }

  // Función auxiliar para imprimir en pantalla
  print(data) {
    const out = document.getElementById('output');
    out.textContent = (typeof data === 'string') ? data : JSON.stringify(data, null, 2);
  }

  listarNombres() {
    const nombres = this.users.map(u => u.name);
    this.print(nombres);
  }

  mostrarInfoBasicaPorNombre() {
    const nombre = prompt("Ingrese nombre exacto:");
    const usuario = this.users.find(u => u.name === nombre);
    if (usuario) {
      this.print({ username: usuario.username, email: usuario.email });
    } else {
      this.print("Usuario no encontrado");
    }
  }

  mostrarDireccionPorNombre() {
    const nombre = prompt("Ingrese nombre exacto:");
    const usuario = this.users.find(u => u.name === nombre);
    if (usuario) {
      this.print(usuario.address);
    } else {
      this.print("Usuario no encontrado");
    }
  }

  mostrarInfoAvanzadaPorNombre() {
    const nombre = prompt("Ingrese nombre exacto:");
    const usuario = this.users.find(u => u.name === nombre);
    if (usuario) {
      this.print({
        telefono: usuario.phone,
        sitioWeb: usuario.website,
        compania: usuario.company
      });
    } else {
      this.print("Usuario no encontrado");
    }
  }

  listarCompaniasYCatchphrase() {
    const datos = this.users.map(u => ({
      compania: u.company.name,
      frase: u.company.catchPhrase
    }));
    this.print(datos);
  }

  listarNombresOrdenados() {
    const nombres = this.users.map(u => u.name).sort();
    this.print(nombres);
  }
}

// Instancia y asociación de botones
const svc = new UsersService();
svc.init().then(() => {
  document.getElementById('btnNombres').onclick = () => svc.listarNombres();
  document.getElementById('btnBasica').onclick = () => svc.mostrarInfoBasicaPorNombre();
  document.getElementById('btnDireccion').onclick = () => svc.mostrarDireccionPorNombre();
  document.getElementById('btnAvanzada').onclick = () => svc.mostrarInfoAvanzadaPorNombre();
  document.getElementById('btnCompanias').onclick = () => svc.listarCompaniasYCatchphrase();
  document.getElementById('btnOrdenados').onclick = () => svc.listarNombresOrdenados();
});