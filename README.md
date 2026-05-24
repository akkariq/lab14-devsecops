<div align="center">

# 🛡️ DevSecOps & Software Security Labs

### Лабораторная работа №14 · Безопасность в жизненном цикле разработки ПО

<br/>

![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=for-the-badge&logo=flask&logoColor=white)
![Bandit](https://img.shields.io/badge/Bandit-SAST-FF6B35?style=for-the-badge&logo=python&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express&logoColor=white)
![NPM Audit](https://img.shields.io/badge/NPM%20Audit-SCA-CB3837?style=for-the-badge&logo=npm&logoColor=white)

<br/>

> Практическое исследование методологии **DevSecOps** через призму  
> **SAST · SCA · Runtime Protection** на реальных уязвимых приложениях.

</div>

---

## 📖 О проекте

### Концепция Shift Left Security

Традиционная модель разработки ПО предполагала проверку безопасности на финальных этапах жизненного цикла — непосредственно перед релизом или уже после него. Методология **Shift Left Security** означает смещение практик обеспечения безопасности **влево по временной шкале** разработки: в среду разработчика, в процесс написания кода и в CI/CD-пайплайн.

**Ключевые принципы:**
- Уязвимость, обнаруженная на этапе кодирования, обходится в **100× дешевле**, чем та же уязвимость, выявленная после релиза.
- Разработчик несёт ответственность за безопасность кода наравне с командой информационной безопасности.
- Автоматизированные инструменты (SAST, SCA, DAST) встраиваются в стандартный рабочий процесс разработки.

### Shift Left Testing

Аналогичный принцип применяется к тестированию: верификация функциональности и безопасности переносится на наиболее ранние этапы разработки. Это позволяет сократить стоимость исправления дефектов, ускорить время выхода продукта на рынок и обеспечить непрерывное качество кодовой базы.

---

## 🗂️ Структура репозитория

```text
lab14-devsecops/
│
├── 📂 python-sast/          # Часть 1: Статический анализ (SAST) Python/Flask-приложения
│   ├── app.py               # Flask-приложение с исправленными уязвимостями
│   └── .bandit              # Конфигурационный файл Bandit (настройки анализа)
│
├── 📂 node-sca-dast/        # Часть 2: SCA + Runtime Protection Node.js-приложения
│   ├── app.js               # Express-сервер с CSP и защитой от SQLi
│   ├── package.json         # Зависимости Node.js (актуальные безопасные версии)
│   └── views/
│       └── index.ejs        # Шаблон с безопасным DOM API вместо innerHTML
│
├── .gitignore
└── README.md                # Главное оглавление (этот файл)
```

---

## 📋 Оглавление лабораторных работ

| № | Часть | Технологии | Инструменты безопасности | Ссылка |
|---|---|---|---|---|
| 1 | **Python SAST** — Статический анализ Flask-приложения | Python 3.11, Flask, SQLite | Bandit (SAST) | [Перейти →](./python-sast/README.md) |
| 2 | **Node.js SCA + Runtime** — Анализ зависимостей и защита рантайма | Node.js 20, Express, EJS, sqlite3 | NPM Audit (SCA), CSP, DOM API | [Перейти →](./node-sca-dast/README.md) |

---

## 🧰 Матрица технологий безопасности

| Категория | Инструмент | Что анализирует | Когда запускается | Покрытие в проекте |
|---|---|---|---|---|
| **SAST** (Static Application Security Testing) | Bandit | Исходный код Python на предмет небезопасных паттернов: SQLi, shell injection, hardcoded secrets | До запуска приложения, на этапе разработки | Часть 1 |
| **SCA** (Software Composition Analysis) | npm audit | Уязвимости в транзитивных зависимостях Node.js согласно базе CVE | При установке пакетов, в CI | Часть 2 |
| **Runtime Protection** | CSP Headers | Попытки XSS и загрузки ресурсов со сторонних доменов в браузере клиента | В момент HTTP-ответа сервера | Часть 2 |
| **DAST** (Dynamic Application Security Testing) | OWASP ZAP | Работающее приложение через HTTP: XSS, SQLi, CSRF, security headers | После деплоя, на тестовом стенде | Часть 2 (анализ) |

---

## 🎯 Изученные классы уязвимостей

- **SQL Injection (CWE-89)** — конкатенация пользовательского ввода в SQL-запросы
- **OS Command Injection (CWE-78)** — передача пользовательского ввода в системную оболочку
- **Hardcoded Credentials (CWE-798)** — хранение секретов непосредственно в исходном коде
- **Vulnerable Dependencies (CWE-1395)** — использование компонентов с известными CVE
- **Cross-Site Scripting / DOM-based XSS (CWE-79)** — небезопасная работа с DOM через `innerHTML`
- **Missing Security Headers** — отсутствие CSP, X-Content-Type-Options и смежных заголовков

---

<div align="center">

**Лабораторная работа №14** · Технологии программирования  
СКФУ · Прикладная информатика в экономике · 2026  
Преподаватель: Щеголев Алексей Алексеевич

</div>