# Инструкция по публикации на GitHub Pages

## Шаг 1: Авторизация в GitHub CLI

Выполните команду для авторизации:
```bash
gh auth login
```

Следуйте инструкциям в терминале (выберите GitHub.com, браузер, и подтвердите авторизацию).

## Шаг 2: Создание репозитория и публикация

После авторизации выполните:

```bash
cd "/home/kyky/Рабочий стол/qwer"
gh repo create school-website --public --source=. --remote=origin --push
```

Или создайте репозиторий вручную:

1. Перейдите на https://github.com/new
2. Создайте новый репозиторий с именем (например, `school-website`)
3. НЕ добавляйте README, .gitignore или лицензию (они уже есть)
4. Выполните команды:

```bash
cd "/home/kyky/Рабочий стол/qwer"
git remote add origin https://github.com/YOUR_USERNAME/school-website.git
git push -u origin main
```

## Шаг 3: Настройка GitHub Pages

1. Перейдите в настройки репозитория: Settings → Pages
2. В разделе "Source" выберите ветку `main` и папку `/ (root)`
3. Нажмите Save
4. Ваш сайт будет доступен по адресу: `https://YOUR_USERNAME.github.io/school-website`

## Альтернативный способ (через веб-интерфейс)

Если предпочитаете использовать веб-интерфейс GitHub:

1. Создайте репозиторий на https://github.com/new
2. Загрузите файлы через веб-интерфейс (Add file → Upload files)
3. Перейдите в Settings → Pages
4. Выберите source: Deploy from a branch → main → / (root)
5. Сохраните изменения

