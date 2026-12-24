# Cars Base MCP

Read-only MCP server for the [Cars Base REST API](https://cars-base.ru/api2). Connect car catalog data to Codex, Claude Code, Cursor and other MCP clients.

[Описание и инструкция на сайте](https://cars-base.ru/mcp?utm_source=github&utm_medium=referral&utm_campaign=mcp)

## Установка

Требуется Node.js 22 или новее (с npm). Сервер запускается локально через stdio; открывать порты или настраивать отдельный сервер не нужно.

```bash
git clone https://github.com/blanzh/carsBase.git
cd carsBase/mcp
npm ci --ignore-scripts
```

### Codex CLI

В каталоге `carsBase/mcp`:

```bash
codex mcp add cars-base -- node "$(pwd)/server.mjs"
codex mcp list
```

### Claude Code

```bash
claude mcp add --transport stdio cars-base -- node "$(pwd)/server.mjs"
claude mcp list
```

Перезапустите сессию клиента после добавления. Для других MCP-клиентов используйте стандартную конфигурацию stdio:

```json
{
  "mcpServers": {
    "cars-base": {
      "command": "node",
      "args": ["/absolute/path/to/carsBase/mcp/server.mjs"]
    }
  }
}
```

### Доступ к полной базе

По умолчанию используется демо-ключ `test` (те же 50 марок, что в веб-демо). Для полной базы требуется собственный действующий [ключ Cars Base](https://cars-base.ru/?utm_source=github&utm_medium=referral&utm_campaign=mcp#plans).

Создайте **вне репозитория** приватный файл, например `~/.config/cars-base/mcp.env`, с правами доступа только владельца:

```bash
mkdir -p ~/.config/cars-base
touch ~/.config/cars-base/mcp.env
chmod 600 ~/.config/cars-base/mcp.env
```

Откройте его в редакторе и укажите свой ключ как `CARS_BASE_TOKEN=ваш_ключ`. Не добавляйте файл или ключ в Git, запросы агенту или скриншоты. Для платного доступа замените команду запуска сервера:

```bash
node --env-file="$HOME/.config/cars-base/mcp.env" /absolute/path/to/carsBase/mcp/server.mjs
```

В настройках MCP укажите `command: node` и два аргумента: абсолютный путь `--env-file=/...` и абсолютный путь к `server.mjs`. Ключ передаётся только по HTTPS на официальный API Cars Base. Соблюдаются действующие лимиты и условия доступа; использование самого MCP не открывает платный каталог.

## Инструменты

| Tool | Описание |
|---|---|
| catalog_status | Дата обновления и общие счётчики |
| list_marks | Марки |
| list_models | Модели выбранной марки |
| list_generations | Поколения выбранной модели |
| list_configurations | Конфигурации поколения |
| list_modifications | Модификации конфигурации |
| get_modification_details | Характеристики и опции конкретной модификации |

Поиск работает по ID, возвращаемым предыдущими запросами. Списки ограничены 25 записями на вызов. Нет произвольных запросов к базе, выгрузок файлов или операций записи.

Пример запроса агенту: «Через cars-base найди BMW 3 серии, выбери подходящее поколение и покажи технические характеристики конкретной модификации. Не выдумывай отсутствующие сведения».

## Tests

```bash
npm test
```

Тесты используют реальное публичное API с демо-ключом и отдельным заведомо неверным ключом, проверяют MCP-инициализацию, 7 инструментов, получение модификации и ограничение доступа.

## English

Install Node.js 22+, clone the repository, and run `npm ci --ignore-scripts` in the `mcp` directory. Configure your MCP client to run `node /absolute/path/to/carsBase/mcp/server.mjs` (stdio). The default is the existing Cars Base demo. For paid access, set `CARS_BASE_TOKEN` in a private environment file outside the repository and launch Node with `--env-file=/absolute/private/path`. No tokens should be committed. The MCP server is a read-only wrapper around the existing public HTTPS REST API; existing demo restrictions and API limits still apply.
