def analyze_positive_numbers(numbers):
    """Возвращает сумму и количество положительных элементов массива."""
    # Отбираем только те элементы, которые больше нуля.
    positive_numbers = [number for number in numbers if number > 0]

    # Возвращаем сразу два результата: сумму и количество найденных элементов.
    return sum(positive_numbers), len(positive_numbers)


def main():
    # Пользователь вводит элементы массива одной строкой через пробел.
    raw_numbers = input("Введите элементы массива A через пробел: ")

    # Разбиваем строку на отдельные значения и преобразуем их в числа.
    numbers = [float(item) for item in raw_numbers.split()]

    # Вызываем функцию анализа массива.
    positive_sum, positive_count = analyze_positive_numbers(numbers)

    # Выводим результат работы программы.
    print(f"Сумма положительных элементов: {positive_sum}")
    print(f"Количество положительных элементов: {positive_count}")


if __name__ == "__main__":
    # Точка входа в программу.
    main()
