import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const data = {
    news: [
        "https://jsonplaceholder.typicode.com/posts",
        "https://jsonplaceholder.typicode.com/comments"
    ],
    users: [
        "https://jsonplaceholder.typicode.com/users"
    ]
};

app.get("/urls/:keyword", (req, res) => {
    const keyword = req.params.keyword;

    if (!data[keyword]) {
        return res.status(404).json({ error: "Ключевое слово не найдено" });
    }

    res.json(data[keyword]);
});

app.get("/download", async (req, res) => {
    try {
        const url = req.query.url;

        if (!url) {
            return res.status(400).json({ error: "URL не указан" });
        }

        const response = await fetch(url);
        const text = await response.text();

        res.json({
            size: text.length,
            content: text
        });

    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});