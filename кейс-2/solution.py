def analyze_greater_than_b(numbers, border):
    """Возвращает количество и произведение элементов, которые больше числа B."""
    # Формируем список элементов массива, которые больше заданной границы B.
    selected_numbers = [number for number in numbers if number > border]

    # Начальное значение произведения равно 1, потому что это нейтральный элемент умножения.
    product = 1

    # Последовательно умножаем подходящие элементы друг на друга.
    for number in selected_numbers:
        product *= number

    # Если элементов больше B нет, по условию выводим произведение 0.
    if not selected_numbers:
        product = 0

    # Возвращаем количество найденных элементов и их произведение.
    return len(selected_numbers), product


def main():
    # Вводим массив A одной строкой.
    raw_numbers = input("Введите элементы массива A через пробел: ")

    # Вводим число B, с которым будут сравниваться элементы массива.
    border = float(input("Введите число B: "))

    # Преобразуем введенную строку в список чисел.
    numbers = [float(item) for item in raw_numbers.split()]

    # Выполняем расчет количества и произведения.
    count, product = analyze_greater_than_b(numbers, border)

    # Показываем результат пользователю.
    print(f"Количество элементов, больших B: {count}")
    print(f"Произведение элементов, больших B: {product}")


if __name__ == "__main__":
    # Точка входа в программу.
    main()
