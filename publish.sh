#!/bin/bash

echo "🚀 Публикация сайта на GitHub Pages"
echo ""

# Проверка авторизации GitHub CLI
if ! gh auth status &>/dev/null; then
    echo "⚠️  GitHub CLI не авторизован"
    echo "Выполните авторизацию:"
    echo "   gh auth login"
    echo ""
    read -p "Нажмите Enter после авторизации, чтобы продолжить..."
fi

# Создание репозитория
REPO_NAME="school-website"
echo "📦 Создание репозитория '$REPO_NAME'..."

if gh repo create $REPO_NAME --public --source=. --remote=origin --push 2>/dev/null; then
    echo "✅ Репозиторий создан и код отправлен!"
    echo ""
    echo "🌐 Следующий шаг:"
    echo "1. Перейдите на: https://github.com/$(gh api user --jq .login)/$REPO_NAME/settings/pages"
    echo "2. В разделе 'Source' выберите:"
    echo "   - Branch: main"
    echo "   - Folder: / (root)"
    echo "3. Нажмите Save"
    echo ""
    echo "Ваш сайт будет доступен через несколько минут по адресу:"
    echo "https://$(gh api user --jq .login).github.io/$REPO_NAME"
else
    echo "❌ Ошибка при создании репозитория"
    echo ""
    echo "Попробуйте вручную:"
    echo "1. Создайте репозиторий на https://github.com/new"
    echo "2. Выполните:"
    echo "   git remote add origin https://github.com/YOUR_USERNAME/$REPO_NAME.git"
    echo "   git push -u origin main"
    echo "3. Включите GitHub Pages в настройках репозитория"
fi

