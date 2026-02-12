class Iteracion:
    def __init__(self, numero_fila, random_generado, demanda_generada, cantidad_a_comprar,
                 precio_venta_unitario, precio_devolucion_unitario, costo_compra_unitario, costo_oportunidad_unitario,
                 ganancia_acumulada_anterior):

        self.numero_fila = numero_fila
        self.random_generado = random_generado
        self.demanda_generada = demanda_generada
        self.cantidad_a_comprar = cantidad_a_comprar

        if self.demanda_generada < self.cantidad_a_comprar:
            self.cantidad_vendida = self.demanda_generada
        else:
            self.cantidad_vendida = self.cantidad_a_comprar

        if self.cantidad_a_comprar > self.demanda_generada:
            self.cantidad_devolucion = self.cantidad_a_comprar - self.demanda_generada
        else:
            self.cantidad_devolucion = 0

        if self.demanda_generada > self.cantidad_a_comprar:
            self.demanda_insatisfecha = self.demanda_generada - self.cantidad_a_comprar
        else:
            self.demanda_insatisfecha = 0

        self.ingreso_por_ventas = self.cantidad_vendida * precio_venta_unitario
        self.ingreso_por_devoluciones = self.cantidad_devolucion * precio_devolucion_unitario
        self.costo_por_compra = self.cantidad_a_comprar * costo_compra_unitario
        self.costo_por_oportunidad = self.demanda_insatisfecha * costo_oportunidad_unitario

        ingresos_totales = self.ingreso_por_ventas + self.ingreso_por_devoluciones
        egresos_totales = self.costo_por_compra + self.costo_por_oportunidad

        self.ganancia_neta = ingresos_totales - egresos_totales
        self.ganancia_acumulada = ganancia_acumulada_anterior + self.ganancia_neta

    def convertir_a_diccionario(self):
        return {
            "dia": self.numero_fila,
            "rnd": round(self.random_generado, 4),
            "demanda": self.demanda_generada,
            "cantidad_comprada": self.cantidad_a_comprar,
            "ventas": self.cantidad_vendida,
            "devoluciones": self.cantidad_devolucion,
            "demanda_insatisfecha": self.demanda_insatisfecha,
            "ingreso_ventas": round(self.ingreso_por_ventas, 2),
            "ingreso_devoluciones": round(self.ingreso_por_devoluciones, 2),
            "costo_compra": round(self.costo_por_compra, 2),
            "costo_oportunidad": round(self.costo_por_oportunidad, 2),
            "ganancia_dia": round(self.ganancia_neta, 2),
            "ganancia_acumulada": round(self.ganancia_acumulada, 2)
        }