# Cars Base — бесплатная база марок и моделей автомобилей (JSON, CSV)

[Сайт Cars Base](https://cars-base.ru/?utm_source=github&utm_medium=referral&utm_campaign=readme) · [Демо с характеристиками](https://cars-base.ru/?utm_source=github&utm_medium=referral&utm_campaign=readme#demo) · [Тарифы](https://cars-base.ru/?utm_source=github&utm_medium=referral&utm_campaign=readme#plans) · [Документация REST API](https://cars-base.ru/api2?utm_source=github&utm_medium=referral&utm_campaign=readme)

В этом репозитории — бесплатный справочник марок и моделей легковых автомобилей без технических характеристик.
**cars.json** - база данных марок и моделей легковых автомобилей  
**cars.csv** - версия в формате таблицы 

**Данные:**
- ID_MARK
- Марка
- Марка кириллица
- Популярная марка
- Страна
- Год марки от
- Год марки до
- MODEL_ID
- Модель
- Модель кириллица
- Класс
- Год модели от
- Год модели до

API ручка для получения всех марок и моделей автомобилей без характеристик:  
https://api.cars-base.ru/full  
Остальные маршруты описаны в [документации REST API](https://cars-base.ru/api2?utm_source=github&utm_medium=referral&utm_campaign=readme).

_База обновляется!_
## База 1. Расширенная база легковых автомобилей CSV, XLSX, MySQL, JSON
Также имеется база автомобилей (https://auto.ru/catalog/cars/) содержащая следующие поля:
- id
- Марка
- Модель
- Название поколения
- Год начала производства
- Год окончания производства
- Тип кузова

Технические характеристики, опции, логотипы и (в полном тарифе) фотографии автомобилей. Доступны JSON, CSV, XLSX, MySQL, PostgreSQL и REST API.

- [База для CRM и автосервисов](https://cars-base.ru/baza-avtomobiley-dlya-crm?utm_source=github&utm_medium=referral&utm_campaign=readme)
- [Примеры Excel, CSV и JSON](https://cars-base.ru/baza-avtomobiley-excel?utm_source=github&utm_medium=referral&utm_campaign=readme)
- [История обновлений](https://cars-base.ru/?utm_source=github&utm_medium=referral&utm_campaign=readme#catalog-history)

Подробнее об использовании, продлении и ограничениях: [частые вопросы](https://cars-base.ru/?utm_source=github&utm_medium=referral&utm_campaign=readme#faq).

## MCP для ИИ-агентов

[Страница Cars Base MCP](https://cars-base.ru/mcp?utm_source=github&utm_medium=referral&utm_campaign=mcp) · [Установка Cars Base MCP](mcp/README.md) для Codex, Claude Code и других MCP-клиентов. Демо работает без покупки ключа; для полной базы действует обычный API-ключ.

## База 2. Расширенная база CSV, JSON коммерческого транспорта и мототехники
**!!!ТОЛЬКО!!!** **Марка и Модель** без характеристик  

Пример CSV:
```
Категория,Марка,Модель
Лёгкие коммерческие,Citroen,Berlingo
Лёгкие коммерческие,Citroen,C25
Лёгкие коммерческие,Citroen,Jumper
Лёгкие коммерческие,Citroen,Jumpy
Лёгкие коммерческие,Fiat Professional,242-serie
Лёгкие коммерческие,Fiat Professional,Doblo
Лёгкие коммерческие,Fiat Professional,Ducato
...
```
Пример JSON:
```json
{
  "Лёгкие коммерческие": {
    "Citroen": [
      "Berlingo",
      "C25",
      "Jumper",
      "Jumpy"
    ],
    "Fiat Professional": [
      "242-serie",
      "Doblo",
      "Ducato",
      ...
```
**Для получения полной базы свяжитесь со мной** в **[Telegram](https://t.me/gulpsun9)**
с пометкой "**Коммерческий и мото транспорт**"

Источник данных:  
https://auto.ru/lcv/all/  
https://auto.ru/motorcycle/all/
