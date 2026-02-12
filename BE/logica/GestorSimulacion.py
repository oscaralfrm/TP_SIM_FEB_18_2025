import time
import math
from soporte.Generadores import generar_numero_aleatorio, calcular_vector_probabilidades_acumuladas, \
    obtener_demanda_segun_probabilidad
from clases.Iteracion import Iteracion


class GestorSimulacion:

    def ejecutar_todas_las_simulaciones(self, datos_entrada):
        tiempo_inicio = time.time()

        lista_demandas = datos_entrada['demandas']
        lista_probabilidades = datos_entrada['probabilidades']
        probabilidades_acumuladas = calcular_vector_probabilidades_acumuladas(lista_probabilidades)

        diccionario_politicas = datos_entrada['politicas']
        activar_politica_a = diccionario_politicas.get('politica_a', False)
        cantidad_politica_b = diccionario_politicas.get('politica_b', 0)
        cantidad_politica_c = diccionario_politicas.get('politica_c', 0)

        resultados_finales = {}
        mayor_ganancia_encontrada = -999999999.0
        nombre_mejor_politica = "Ninguna"

        if activar_politica_a:
            resultado_a = self.simular_una_politica(datos_entrada, lista_demandas, probabilidades_acumuladas,
                                                    'Politica_A', 0)
            resultados_finales['politica_a'] = resultado_a

            if resultado_a['ganancia_total'] > mayor_ganancia_encontrada:
                mayor_ganancia_encontrada = resultado_a['ganancia_total']
                nombre_mejor_politica = "Política A (Demanda Anterior)"

        if cantidad_politica_b > 0:
            resultado_b = self.simular_una_politica(datos_entrada, lista_demandas, probabilidades_acumuladas,
                                                    'Politica_B', cantidad_politica_b)
            resultados_finales['politica_b'] = resultado_b

            if resultado_b['ganancia_total'] > mayor_ganancia_encontrada:
                mayor_ganancia_encontrada = resultado_b['ganancia_total']
                nombre_mejor_politica = "Política B (Fija: " + str(cantidad_politica_b) + ")"

        if cantidad_politica_c > 0:
            resultado_c = self.simular_una_politica(datos_entrada, lista_demandas, probabilidades_acumuladas,
                                                    'Politica_C', cantidad_politica_c)
            resultados_finales['politica_c'] = resultado_c

            if resultado_c['ganancia_total'] > mayor_ganancia_encontrada:
                mayor_ganancia_encontrada = resultado_c['ganancia_total']
                nombre_mejor_politica = "Política C (Fija: " + str(cantidad_politica_c) + ")"

        tiempo_final = time.time()
        duracion_segundos = round(tiempo_final - tiempo_inicio, 4)

        return {
            "resultados": resultados_finales,
            "mejor_politica": nombre_mejor_politica,
            "tiempo_ejecucion": duracion_segundos
        }

    def simular_una_politica(self, parametros, demandas, prob_acumuladas, nombre_politica, cantidad_fija_compra):

        dia_visualizacion_inicio = parametros['visualizacion']['desde_dia']
        cantidad_dias_visualizar = parametros['visualizacion']['cantidad_dias']
        dia_visualizacion_fin = dia_visualizacion_inicio + cantidad_dias_visualizar

        precio_venta = parametros['precio_venta']
        precio_devolucion = parametros['precio_devolucion']
        costo_unitario = parametros['costo_unitario']
        costo_oportunidad = parametros['costo_oportunidad']
        cantidad_dias_simulacion = parametros['dias_simulacion']

        lista_iteraciones_para_mostrar = []
        acumulador_ganancias_global = 0.0

        lista_ganancias_por_dia = []

        demanda_del_dia_anterior = 0

        for dia_actual in range(1, cantidad_dias_simulacion + 1):

            random_generado = generar_numero_aleatorio()
            demanda_simulada = obtener_demanda_segun_probabilidad(random_generado, demandas, prob_acumuladas)

            cantidad_a_comprar_hoy = 0

            if nombre_politica == 'Politica_A':
                if dia_actual > 1:
                    cantidad_a_comprar_hoy = demanda_del_dia_anterior
                else:
                    cantidad_a_comprar_hoy = 0
            else:
                cantidad_a_comprar_hoy = cantidad_fija_compra

            fila_actual = Iteracion(
                numero_fila=dia_actual,
                random_generado=random_generado,
                demanda_generada=demanda_simulada,
                cantidad_a_comprar=cantidad_a_comprar_hoy,
                precio_venta_unitario=precio_venta,
                precio_devolucion_unitario=precio_devolucion,
                costo_compra_unitario=costo_unitario,
                costo_oportunidad_unitario=costo_oportunidad,
                ganancia_acumulada_anterior=acumulador_ganancias_global
            )

            acumulador_ganancias_global = fila_actual.ganancia_acumulada
            lista_ganancias_por_dia.append(fila_actual.ganancia_neta)
            demanda_del_dia_anterior = demanda_simulada

            if dia_actual >= dia_visualizacion_inicio and dia_actual < dia_visualizacion_fin:
                lista_iteraciones_para_mostrar.append(fila_actual.convertir_a_diccionario())

        promedio_ganancias = acumulador_ganancias_global / cantidad_dias_simulacion

        ganancia_maxima_dia = -99999999.0
        ganancia_minima_dia = 99999999.0

        for ganancia in lista_ganancias_por_dia:
            if ganancia > ganancia_maxima_dia:
                ganancia_maxima_dia = ganancia
            if ganancia < ganancia_minima_dia:
                ganancia_minima_dia = ganancia

        desviacion_estandar = 0
        if cantidad_dias_simulacion > 1:
            suma_diferencias_cuadrado = 0
            for ganancia in lista_ganancias_por_dia:
                diferencia = ganancia - promedio_ganancias
                suma_diferencias_cuadrado += diferencia * diferencia

            varianza = suma_diferencias_cuadrado / (cantidad_dias_simulacion - 1)
            desviacion_estandar = math.sqrt(varianza)

        return {
            "ganancia_total": round(acumulador_ganancias_global, 2),
            "ganancia_promedio": round(promedio_ganancias, 2),
            "ganancia_maxima": round(ganancia_maxima_dia, 2),
            "ganancia_minima": round(ganancia_minima_dia, 2),
            "desviacion_estandar": round(desviacion_estandar, 2),
            "vectores_estado": lista_iteraciones_para_mostrar
        }