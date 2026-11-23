package main

import (
	"fmt"
)

// 1. Описание базовых данных через переменные (строки, числа, логические значения)
var shopName string = "Hardware Shop"
var isShopOpen bool = true
var deliveryCost float64 = 500.0

// 2. Создание объекта товара (в Go для этого используется struct - структура)
type Product struct {
	ID       string
	Title    string
	Price    float64
	OldPrice float64
	InStock  bool
	Category string
}

func main() {
	// Создаём экземпляр товара (объект)
	featuredProduct := Product{
		ID:       "rtx-4070-super",
		Title:    "Видеокарта MSI RTX 4070 SUPER",
		Price:    58990.0,
		OldPrice: 75000.0,
		InStock:  true,
		Category: "Видеокарты",
	}

	// 3. Применение арифметических операторов (вычитание, деление, умножение)
	discountAmount := featuredProduct.OldPrice - featuredProduct.Price
	// Операторы сравнения (>) и логические операторы (&&)
	isExpensive := featuredProduct.Price > 50000
	canBuy := featuredProduct.InStock && isShopOpen

	// Форматирование цены (функция)
	formattedPrice := formatPrice(featuredProduct.Price)
	
	// Расчёт скидки (функция)
	discountPercent := calculateDiscount(featuredProduct.OldPrice, featuredProduct.Price)
	
	// Определение статуса (функция)
	status := getProductStatus(featuredProduct.InStock)
	
	// Краткое описание (функция)
	shortDesc := createShortDescription(featuredProduct.Title, featuredProduct.Category, featuredProduct.Price)

	// 4. Вывод результата работы функций в консоль
	fmt.Println("Результаты работы:")
	fmt.Println("Магазин:", shopName)
	fmt.Println("Цена:", formattedPrice)
	fmt.Println("Скидка:", discountPercent, "% (сумма скидки:", discountAmount, "руб.)")
	fmt.Println("Статус:", status)
	fmt.Println("Краткое описание:", shortDesc)
	fmt.Println("Дорогой товар?", isExpensive)
	fmt.Println("Можно ли купить?", canBuy)
}

// 5. Функции для форматирования, расчёта скидки, статуса и описания

// Форматирование цены (добавляет знак рубля)
func formatPrice(price float64) string {
	return fmt.Sprintf("%.0f ₽", price)
}

// Расчёт скидки в процентах
func calculateDiscount(oldPrice, currentPrice float64) int {
	if oldPrice <= currentPrice || oldPrice == 0 {
		return 0
	}
	return int(((oldPrice - currentPrice) / oldPrice) * 100)
}

// Определение статуса товара
func getProductStatus(inStock bool) string {
	if inStock {
		return "В наличии"
	}
	return "Нет в наличии"
}

// Формирование краткого описания
func createShortDescription(title, category string, price float64) string {
	return fmt.Sprintf("%s: %s за %s", category, title, formatPrice(price))
}