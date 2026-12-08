import dotenv from "dotenv"
import path from "path"

dotenv.config({
    path: path.resolve(__dirname, "..", ".env.qa"),
    override: true
})

export class ConfigManager{
    static get baseURL()
    {
        const baseURL = process.env.BASE_URL;
        if (!baseURL) {
            throw new Error("BASE_URL is not configured in src/test/.env.qa");
        }
        return baseURL;
    }

}