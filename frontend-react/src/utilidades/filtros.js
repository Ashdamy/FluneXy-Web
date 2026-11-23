// Filtro por estado de los listados (componente FiltroEstado).
// valor: 'todos' | 'activos' | 'inactivos'; los registros tienen el campo "activo".
export function filtrarPorEstado(lista, valor) {
  if (valor === 'activos') return lista.filter((registro) => registro.activo)
  if (valor === 'inactivos') return lista.filter((registro) => !registro.activo)
  return lista
}

// Busqueda por nombre: sin distinguir mayusculas ni espacios en los extremos.
export function filtrarPorNombre(lista, busqueda) {
  const texto = busqueda.trim().toLowerCase()
  return lista.filter((registro) => registro.nombre.toLowerCase().includes(texto))
}
