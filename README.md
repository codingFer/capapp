# CapApp

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.3.12.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.


- https://www.youtube.com/watch?v=eL5YJVgFF4U

# Crear proyecto Angular
ng new capApp

# Entrar en el directorio del proyecto
cd capApp

# Instalar Capacitor Core
npm install @capacitor/core @capacitor/cli

# Inicializar Capacitor en el proyecto
npx cap init capApp com.example.capapp

# Generar componente de ejemplo
ng generate component components/home

# Construir proyecto para producción
ng build --prod

# Agregar plataforma Android
npm install @capacitor/android
npx cap add android

# sync plataforma Android, copia los assets y actualiza los plugins y configura el archivo capacitor.config.ts
npx cap sync

# copy del dist plataforma Android, para mover el codigo de config y assets
npx cap copy
