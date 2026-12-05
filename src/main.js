/**
 * Функция для расчета выручки
 * @param purchase запись о покупке
 * @param _product карточка товара
 * @returns {number}
 */
function calculateSimpleRevenue(purchase, _product) {
   // @TODO: Расчет выручки от операции
   // purchase — это одна из записей в поле items из чека в data.purchase_records
   // _product — это продукт из коллекции data.products
    const { discount, sale_price, quantity } = purchase;

    const discountRate = discount / 100;
    const fullPrice = sale_price * quantity;
    const revenue = fullPrice * (1 - discountRate);
    
    return revenue;
}

/**
 * Функция для расчета бонусов
 * @param index порядковый номер в отсортированном массиве
 * @param total общее число продавцов
 * @param seller карточка продавца
 * @returns {number}
 */
function calculateBonusByProfit(index, total, seller) {
    // @TODO: Расчет бонуса от позиции в рейтинге
    const { profit } = seller;

    if (index === total -1) {
        return 0;
    } else if (index === 0) {
        return profit * 0.15;
    } else if (index === 1 || index === 2) {
        return profit * 0.10;
    } else {
        return profit * 0.05;
    }
}

/**
 * Функция для анализа данных продаж
 * @param data
 * @param options
 * @returns {{revenue, top_products, bonus, name, sales_count, profit, seller_id}[]}
 */
function analyzeSalesData(data, options) {

    // @TODO: Проверка входных данных
    if (!data) {
        throw new Error('Данные не переданы');
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        throw new Error('Некорректный формат данных');
    }
    if (!Array.isArray(data.sellers)) {
        throw new Error('Некорректные данные продавцов');
    }

    if (!Array.isArray(data.products)) {
        throw new Error('Некорректные данные товаров');
    }

    if (!Array.isArray(data.purchase_records)) {
        throw new Error('Некорректные данные о продажах');
    }


    if (!options || typeof options !== 'object' || Array.isArray(options)) {
        throw new Error('Некорректные настройки');
    }

    if (typeof options.calculateRevenue !== 'function') {
        throw new Error('Не передана функция расчёта выручки');
    }

    if (typeof options.calculateBonus !== 'function') {
        throw new Error('Не передана функция расчёта бонуса');
    }


    const { calculateRevenue, calculateBonus } = options; // Сюда передадим функции для расчётов


    // Здесь посчитаем промежуточные данные и отсортируем продавцов

    const sellersStats = data.sellers.map(seller => ({
        seller_id: seller.id,
        sales_count: 0,
        revenue: 0,
        profit: 0
    }));


    const sellersIndex = {};

    sellersStats.forEach(seller => {
        sellersIndex[seller.seller_id] = seller;
    });

    // Вызовем функцию расчёта бонуса для каждого продавца в отсортированном массиве

    // Сформируем и вернём отчёт

    // @TODO: Проверка наличия опций

    // @TODO: Подготовка промежуточных данных для сбора статистики

    // @TODO: Индексация продавцов и товаров для быстрого доступа

    // @TODO: Расчет выручки и прибыли для каждого продавца

    // @TODO: Сортировка продавцов по прибыли

    // @TODO: Назначение премий на основе ранжирования

    // @TODO: Подготовка итоговой коллекции с нужными полями
}
