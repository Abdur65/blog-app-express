const EnvironmentVariables = [
    "DB_HOST",
    "DB_PORT",
    "DB_USER",
    "DB_PASSWORD",
    "DB_NAME",
    "JWT_SECRET",
    "JWT_EXPIRES_IN"
]

for (const name of EnvironmentVariables){
    if (!process.env[name]){
        throw new Error (
            `Missing required environment variable ${name}`
        )
    }
}

export const env = {
    port: Number(process.env.PORT) || 3000,

    database: {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        name: process.env.DB_NAME        
    },

    jwt: {
        secret: process.env.JWT_SECRET,
        expiresIn: process.env.JWT_EXPIRES_IN
    }
}