# Usamos la imagen oficial de Playwright
FROM mcr.microsoft.com/playwright:v1.40.0-focal

# Establecemos el directorio de trabajo DENTRO del contenedor
WORKDIR /app

# Copiamos los archivos de configuración desde la carpeta actual (Challenge1B)
# al directorio /app dentro del contenedor
COPY package*.json ./

# Instalamos dependencias
RUN npm ci

# Copiamos TODO el código de Challenge1B al contenedor
COPY . .

# Ejecutamos las pruebas
CMD ["npm", "run", "test"]