import random


def generar_numero_aleatorio():
    return random.random()


def calcular_vector_probabilidades_acumuladas(lista_probabilidades):
    lista_acumulada = []
    acumulador = 0.0
    for probabilidad in lista_probabilidades:
        acumulador += probabilidad
        lista_acumulada.append(acumulador)
    return lista_acumulada


def obtener_demanda_segun_probabilidad(numero_random, lista_demandas, lista_prob_acumuladas):
    for indice in range(len(lista_prob_acumuladas)):
        probabilidad_limite = lista_prob_acumuladas[indice]
        if numero_random < probabilidad_limite:
            return lista_demandas[indice]

    ultimo_indice = len(lista_demandas) - 1
    return lista_demandas[ultimo_indice]