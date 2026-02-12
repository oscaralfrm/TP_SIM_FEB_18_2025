def validar_datos_formulario(datos):
    lista_errores = []

    lista_demandas = datos.get('demandas')
    if lista_demandas is None:
        lista_errores.append("Debe ingresar las demandas.")
    else:
        for d in lista_demandas:
            if d < 0:
                lista_errores.append("Las demandas no pueden ser negativas.")
                break

    lista_probs = datos.get('probabilidades', [])
    suma_probabilidades = 0
    for p in lista_probs:
        if p < 0 or p > 1:
            lista_errores.append("Las probabilidades deben ser entre 0 y 1.")
        suma_probabilidades += p

    diferencia = abs(suma_probabilidades - 1.0)
    if diferencia > 0.001:
        lista_errores.append("La suma de probabilidades debe ser 1.0 (Suma actual: " + str(suma_probabilidades) + ")")

    if len(lista_probs) != len(lista_demandas):
        lista_errores.append("La cantidad de probabilidades no coincide con la cantidad de demandas.")

    if datos.get('costo_unitario', -1) < 0:
        lista_errores.append("El costo unitario debe ser positivo.")

    if datos.get('precio_venta', -1) < 0:
        lista_errores.append("El precio de venta debe ser positivo.")

    dias = datos.get('dias_simulacion', 0)
    if dias < 1 or dias > 100000:
        lista_errores.append("La cantidad de días a simular debe ser entre 1 y 100,000.")

    datos_visualizacion = datos.get('visualizacion', {})
    cantidad_a_mostrar = datos_visualizacion.get('cantidad_dias', 0)
    if cantidad_a_mostrar > 500:
        lista_errores.append("No se pueden mostrar más de 500 filas en la tabla.")

    return lista_errores